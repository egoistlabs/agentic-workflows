// Creating writing runs and working out where one stands: stage, checkpoints,
// the principles this stage needs, and the blind-stage file list.
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** This app's folder (template/, principles/, stop-slop/). */
export const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

export interface StageMap {
  stages: string[];
  checkpoints: Record<string, { file: string; approves: string }>;
  reads: Record<string, string[]>;
  blind: Record<string, { sees: string[] }>;
}

const read = (p: string) => readFileSync(p, "utf8");
export const stageMap = (): StageMap =>
  JSON.parse(read(join(root, "template", "stages.json"))) as StageMap;
export const runsDir = (cwd = process.cwd()) => join(cwd, ".writing");
export const types = () =>
  readdirSync(join(root, "principles", "types"))
    .map((f) => f.replace(/\.md$/, ""))
    .sort();

const statusField = (dir: string, name: string) =>
  read(join(dir, "STATUS.md"))
    .match(new RegExp(`^${name}:\\s*(.+)$`, "m"))?.[1]
    ?.trim();
const approved = (p: string) =>
  existsSync(p) && /^approved:\s*yes\b/im.test(read(p));

/**
 * The learnings file: the project's brand/learnings.md when it has a brand pack,
 * otherwise one file in the writer's home folder, so corrections follow them to
 * every project.
 */
export const learningsPath = (cwd = process.cwd()) =>
  existsSync(join(cwd, "brand"))
    ? join(cwd, "brand", "learnings.md")
    : join(homedir(), ".agentic-writing", "learnings.md");

/** The rules for a piece written without a run: learnings, core, sentence pass, type. */
export function rules(type?: string, cwd = process.cwd()) {
  if (type && !types().includes(type))
    throw new Error(`unknown type "${type}": ${types().join(", ")}`);
  const lp = learningsPath(cwd);
  const learnings =
    existsSync(lp) && /^- /m.test(read(lp))
      ? read(lp).replace(/^#.*\n+/, "")
      : "";
  const names = ["core", "sentences", ...(type ? [`types/${type}`] : [])];
  return {
    learningsPath: lp,
    learnings,
    principles: names.map((n): [string, string] => [
      n,
      read(join(root, "principles", `${n}.md`)),
    ]),
  };
}

/** Copies the stage folders into .writing/<slug>/ and writes STATUS.md. */
export function newRun(slug: string, type?: string, cwd = process.cwd()) {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(slug ?? ""))
    throw new Error(
      `bad slug "${slug ?? ""}": use lowercase letters, digits and hyphens`,
    );
  if (type && !types().includes(type))
    throw new Error(`unknown type "${type}": ${types().join(", ")}`);
  const dest = join(runsDir(cwd), slug);
  if (existsSync(dest)) throw new Error(`.writing/${slug} already exists`);
  const { stages } = stageMap();
  mkdirSync(dest, { recursive: true });
  for (const s of stages)
    cpSync(join(root, "template", s), join(dest, s), { recursive: true });
  writeFileSync(
    join(dest, "STATUS.md"),
    `# Status\n\ntype: ${type ?? "unset"}\nlearnings: ${learningsPath(cwd)}\nstage: ${stages[0]}\n\n## Log\n`,
  );
  return dest;
}

export interface CheckpointState {
  stage: string;
  file: string;
  approves: string;
  approved: boolean;
  exists: boolean;
}

export interface RunState {
  slug: string;
  dir: string;
  type: string;
  stage: string;
  next?: string;
  recentLog: string[];
  checkpoints: CheckpointState[];
  /** The current stage's checkpoint, while it is not approved. */
  checkpoint?: CheckpointState;
  learnings: string;
  /** Principle files this stage needs, as [name, text]. */
  principles: [string, string][];
  /** Absolute paths a blind stage's subagent may see. */
  blind?: string[];
  instructions: string;
}

/** Reads STATUS.md; throws if an earlier checkpoint was skipped. */
export function runState(slug: string, cwd = process.cwd()): RunState {
  const dir = join(runsDir(cwd), slug);
  if (!existsSync(join(dir, "STATUS.md")))
    throw new Error(`no run at .writing/${slug}`);
  const stage = statusField(dir, "stage");
  if (!stage) throw new Error('STATUS.md has no "stage:" line');
  const type = statusField(dir, "type") ?? "unset";
  const lp = statusField(dir, "learnings") ?? learningsPath(cwd);
  const learnings =
    existsSync(lp) && /^- /m.test(read(lp))
      ? read(lp).replace(/^#.*\n+/, "")
      : "";
  const recentLog = (
    read(join(dir, "STATUS.md")).split(/^## Log\s*$/m)[1] ?? ""
  )
    .trim()
    .split("\n")
    .filter(Boolean)
    .slice(-5);

  const map = stageMap();
  const checkpoints = map.stages.flatMap((s) => {
    const c = map.checkpoints[s];
    if (!c) return [];
    const p = join(dir, s, c.file);
    return [{ ...c, stage: s, approved: approved(p), exists: existsSync(p) }];
  });
  const i = stage === "done" ? map.stages.length : map.stages.indexOf(stage);
  if (i < 0)
    throw new Error(
      `unknown stage "${stage}" in STATUS.md: ${[...map.stages, "done"].join(", ")}`,
    );
  for (const c of checkpoints)
    if (map.stages.indexOf(c.stage) < i && !c.approved)
      throw new Error(
        `stage is ${stage} but ${c.stage}/${c.file} (${c.approves}) is not approved; set stage: ${c.stage} and get the human's approval`,
      );

  const base = { slug, dir, type, stage, recentLog, checkpoints, learnings };
  if (stage === "done") return { ...base, principles: [], instructions: "" };

  const principles = (map.reads[stage] ?? []).flatMap(
    (p): [string, string][] => {
      const name = p === "types/<type>" ? `types/${type}` : p;
      if (name === "types/unset") return [];
      return [[name, read(join(root, "principles", `${name}.md`))]];
    },
  );
  return {
    ...base,
    next: map.stages[i + 1],
    checkpoint: checkpoints.find((c) => c.stage === stage && !c.approved),
    principles,
    blind: map.blind[stage]?.sees.map((f) => join(dir, f)),
    instructions: read(join(dir, stage, "INSTRUCTIONS.md")),
  };
}

/** Every run in .writing/: slug, type and stage. */
export function listRuns(cwd = process.cwd()) {
  const d = runsDir(cwd);
  if (!existsSync(d)) return [];
  return readdirSync(d)
    .filter((s) => existsSync(join(d, s, "STATUS.md")))
    .map((s) => ({
      slug: s,
      type: statusField(join(d, s), "type") ?? "unset",
      stage: statusField(join(d, s), "stage") ?? "?",
    }));
}
