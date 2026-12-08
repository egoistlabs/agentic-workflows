#!/usr/bin/env node
// agentic-writing new <slug> [--type <type>] | route <slug> | list | rules [type]
// route prints the current stage, its principles and instructions, so a fresh
// agent can resume from STATUS.md plus this output alone.
import {
  listRuns,
  newRun,
  root,
  rules,
  runState,
  types,
} from "../core/index.js";

function route(slug: string | undefined) {
  if (!slug) throw new Error("usage: agentic-writing route <slug>");
  const s = runState(slug);
  if (s.stage === "done") {
    console.log(
      `Run done: ${slug}. The finished piece is .writing/${slug}/05-polish/final.md.`,
    );
    return;
  }
  console.log(
    `Run: ${slug} (type: ${s.type})\nStage: ${s.stage}\nWork in: .writing/${slug}/${s.stage}/\n` +
      `Then: stage: ${s.next ?? "done"}\nApp: ${root}\n`,
  );
  console.log(
    `Checkpoints:\n${s.checkpoints
      .map(
        (c) =>
          `  ${c.stage}/${c.file} (${c.approves}): ${c.approved ? "approved" : "open"}`,
      )
      .join("\n")}\n`,
  );
  if (s.recentLog.length)
    console.log(`Recent log:\n${s.recentLog.join("\n")}\n`);
  if (s.learnings)
    console.log(
      `Project learnings (the human's past corrections; they override the principles):\n${s.learnings}\n`,
    );
  for (const [name, text] of s.principles)
    console.log(`--- principles/${name}.md ---\n${text}\n`);
  if (s.type === "unset" && s.stage !== "04-read")
    console.log(
      `Type is unset. Pick one in 00-brief, write "type: <name>" in STATUS.md and route again. Types: ${types().join(", ")}\n`,
    );
  if (s.blind)
    console.log(
      `BLIND STAGE: give a fresh subagent only these files, with absolute paths: ${s.blind.join(", ")}. It must not see the conversation, the sources or any other stage file.\n`,
    );
  const c = s.checkpoint;
  if (c?.exists)
    console.log(
      `CHECKPOINT: ${c.stage}/${c.file} waits for the human's ${c.approves} approval. Show it and stop.\n` +
        `When they approve, add "approved: yes" to it, log their words in STATUS.md, and move on.\n`,
    );
  else if (c)
    console.log(
      `CHECKPOINT ahead: this stage ends with ${c.stage}/${c.file}, which needs the human's ${c.approves} approval before stage: ${s.next ?? "done"}.\n`,
    );
  console.log(s.instructions);
}

const [cmd, slug, ...rest] = process.argv.slice(2);
const flag = (n: string) => {
  const k = rest.indexOf(`--${n}`);
  return k >= 0 ? rest[k + 1] : undefined;
};
try {
  if (cmd === "new") {
    newRun(slug ?? "", flag("type"));
    console.log(
      `Created .writing/${slug}/. Next: agentic-writing route ${slug}`,
    );
  } else if (cmd === "route") route(slug);
  else if (cmd === "rules") {
    const r = rules(slug);
    console.log(
      `Learnings file: ${r.learningsPath}\n` +
        (r.learnings
          ? `Learnings (the human's past corrections; they override the principles):\n${r.learnings}\n`
          : ""),
    );
    for (const [name, text] of r.principles)
      console.log(`--- principles/${name}.md ---\n${text}\n`);
    if (!slug) console.log(`Types: ${types().join(", ")}`);
  } else if (cmd === "list") {
    const runs = listRuns();
    if (!runs.length) console.log("No runs here.");
    for (const r of runs) console.log(`${r.slug}\t${r.type}\t${r.stage}`);
  } else
    throw new Error(
      "usage: agentic-writing new <slug> [--type <type>] | route <slug> | list | rules [type]",
    );
} catch (e) {
  console.error((e as Error).message);
  process.exit(1);
}
