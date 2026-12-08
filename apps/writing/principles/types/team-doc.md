# Team doc (Google Doc tab, how-to, playbook, process doc)

**Reader:** a teammate who wasn't in the conversation. **Job:** one purpose, named in the title, that the team can still use next quarter. Deliver as a Markdown file the human pastes into Google Docs; never write through the Docs API.

## Shape

- **How-to:** an action title ("Test your frontend and API changes on previews"), a short why (keep the human's own opener if they wrote one), "Before you start", numbered steps in task order, variants, a two-column `You see | Do this` fix table, links.
- **Explainer** ("Testing against the real search engine"): a three-sentence intro, then claim headings that answer why, how, how to run it, proof it works, when to add one. Short paragraphs, `Yes/No` table cells, an image slot for terminal proof.
- **Playbook:** an at-a-glance table (`Step | You do | You get`), a loop or stage diagram, numbered steps per page, decision tables. Inputs go in the prompt's fields, not side files.
- **Process doc:** purpose line, then the tables and steps that repeat every cycle. Batch values live in config, not the doc.

Match the density of the team's recent tabs line by line. When the human names a model tab, read it first and copy its structure and tone.

## Cut

- file names, commands the reader won't run, field rules, test history
- teammate names, dates, prices and open decisions in a reusable doc
- references to sibling tabs ("with the setup in the first tab")
