# Seedance Prompt Authoring Skill

Use this repository as a source of tested, original Seedance prompt examples.

## Read the source data

Load [`content/prompts.json`](content/prompts.json) and select a record by its
`slug`, `category`, `model`, or output settings. Preserve the exact prompt when
the user asks to reuse a tested example. The JSON contains the full prompt,
measured clip URL, audio status, recommended settings, seven-step breakdown,
and two variations.

## Write a new prompt

Build directions in this order:

1. **Subject** — identify the main person, product, creature, or object.
2. **Action** — describe one clear, filmable action and its timing.
3. **Environment** — specify setting, background, and relevant materials.
4. **Camera** — state shot size, angle, movement, and focus behavior.
5. **Lighting** — describe source, direction, color, and contrast.
6. **Audio** — describe dialogue, sound effects, ambience, or music; explicitly
   state when speech or music should be absent.
7. **Constraints** — add continuity, physical realism, framing, and no-text or
   no-logo requirements where appropriate.

Keep physical interactions observable: explain contact, momentum, liquid or
fabric movement, and how the action settles. Avoid stacking unrelated actions
into one short shot. Mark model, duration, resolution, aspect ratio, and native
audio settings explicitly. Never label an untested prompt as tested, and never
attribute a render to a model that was not used.

## Open the interactive gallery

For playable examples and the live prompt editor, visit
<https://seedance3.cc/seedance-prompts>.
