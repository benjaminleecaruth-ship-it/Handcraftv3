# Premium Cinematic Art Direction

## Goal

Make Handcrafted Records feel less like pasted assets and more like a warm cinematic interactive set.

## Visual priority

Premium cinematic first, with psychedelic detail as the texture layer.

## Chosen implementation

The final site uses scalable SVG/CSS/React scene assets instead of the old PNGs. This removes the most visible v1 problems:

- no blurry source upscaling
- no black alpha halo
- no sprite cutout edges
- no awkward `object-fit: cover` cropping
- more consistent perspective and lighting

## Reid

Reid is handled as a stylized shopkeeper inspired by the earlier character, but cleaner and more design-forward. He is not a direct photo likeness. He is drawn as a rigged SVG with separate head, torso, arms, record prop, and placement prop so actions can animate smoothly.

Current action states:

- idle
- walk-shelf
- reach
- walk-machine
- place
- handing
- groove

## Cat

The cat is built from scratch as a warmer, more expressive orange shop cat. It patrols the room, sits and purrs when clicked, and sleeps while music plays.

Current states:

- trot
- curious
- sit
- sleep

## Scene

The room is a layered 2.5D set with independent shelves, counter, turntable, Reid, cat, signage, artifacts, and light effects. The counter occluder hides lower-body edges and helps Reid feel like he is actually behind the counter.

## Production recommendation

For Ian, demo this on a laptop or desktop browser at 1440px wide or larger. The site has a mobile fallback, but the creative intent is desktop-first.
