# Drawing mechanics

How to build a picture that survives a phone, a dark theme and a screenshot. The worked example in `assets/example.html` follows all of this; its helper functions (`flowSVG`, `processSVG`, `systemSVG`, `traceSVG`, `timelineSVG`, `structureSVG`, `stepper`) are meant to be copied and adapted.

## Canvas

- Inline `<svg viewBox="0 0 360 H">`, scaled by CSS (`width:100%; height:auto`). A viewBox 360 wide draws close to 1:1 on a phone.
- Lay out top to bottom. Wide left-to-right flows don't fit a phone; turn them.
- No libraries, no external images, no `<foreignObject>`. Shapes and `<text>` only.
- Wrap each picture in `<figure>` with a `<figcaption>`, and give the `<svg>` `role="img"` and an `aria-label` that states what it shows.

## Text

- 13px for labels, 12.5px for secondary text, never below 11px at drawn size. Two weights.
- A label is one to three words. Sentences go in the caption.
- Width budget: about 6.5px per character at 13px, plus 20px of padding inside a box. A 100px box holds about 12 characters. If a label doesn't fit, shorten the label; don't shrink the type.
- SVG text doesn't wrap. No rotated text.
- Leave 6px between any label and the nearest line. If a label has to sit on a ribbon or fill, make sure it reads on that color in both themes.

## Boxes and arrows

- Boxes: 1px stroke, 6px radius, at least 34px tall. Mark them `class="node"`.
- Arrows: horizontal and vertical segments only, with square bends. Mark each `class="edge"`. Draw heads as small polygons.
- An arrow never passes behind a box that isn't its start or end, two arrows never share a path, and each arrow meets a box at its own point.
- Run return paths in the gutter between lanes or down the outside edge.
- Label an arrow unless its two ends make the meaning obvious. Naming the box it arrives at ("Denied") counts.
- Snap positions to a 4px grid. Even gaps and shared baselines are most of what makes a diagram look deliberate.

## Color

- Define every color as a CSS variable on `:root`, redefine them for dark under `@media (prefers-color-scheme: dark)` guarded by `:root:not([data-theme="light"])`, and again under `:root[data-theme="dark"]`. Style marks through classes that read the variables. Never write a hex value on a mark.
- Color means something or it isn't used. Assign the vocabulary once and print a small key at the top of the page.
- Never rely on color alone: pair it with a word, a position or a shape. Avoid red against green.
- Dim what isn't in focus to about 15% opacity instead of removing it, so the reader keeps their place.

## Scale

- Anything drawn as a width, length or area is to scale, with one scale per picture and across small multiples.
- Give very small values a minimum visible width (2px) and write the number beside them.
- A timeline's ruler is proportional. Evenly spaced events are a different picture.

## Interaction

- Build each picture with a function of the model's output, and re-render on every change. State lives in a few variables.
- **Walk:** a stepper where step 0 is the whole picture. Each step dims everything after it. Captions are written per step and include live numbers.
- **Linking:** give picture parts and caption terms a `data-go="<step>"` attribute and handle the click once on the figure.
- **Push:** native range inputs and a few named preset buttons. Show the result in the picture and in a short row list.
- Tap targets at least 44px high. Respect `prefers-reduced-motion`. Transitions are for opacity only.
- Keep `[hidden]` for switching views. A published page already treats it as `display:none`.

## Page skeleton

1. Title and one sentence saying what the reader will see.
2. The color key.
3. Per picture: a headline that states the takeaway, the figure, the caption, Walk controls, Push controls, a note on what varies, the redraw prompt, an optional "Test yourself" in a closed `<details>`.
4. One model at the top of the script, with its checks. If a check fails, show a plain message and nothing else.

## Before delivery

Run `scripts/check.js`, then look at the screenshots. Fix what you see, run it again, and stop when both pass.
