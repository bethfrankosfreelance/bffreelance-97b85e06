# Replace the homepage portrait with the new photo

## What changes
- The circular portrait at the top of the homepage, under "Welcome", will show the photo you just uploaded.
- The circle is framed on your face: forehead to chin, with the earring in view, so the crop looks intentional at the small size on phones and the larger size on desktop.
- Size, position, soft shadow, cream ring and everything else on the page stay exactly as they are.

## What stays the same
- The photo on the Payments page keeps its current image.
- Your logo, link preview image and all text are untouched.

## Checks
- View the top of the homepage at phone and desktop sizes to confirm the face is centered in the circle and sharp.

## Technical details
- Upload the new photo as a hosted asset (`src/assets/beth-portrait.jpg.asset.json`) and point `src/components/HeroSection.tsx` at it instead of `src/assets/headshot.jpg`.
- Add `object-position` on the hero image (roughly 50% horizontal, 30% vertical) so the square crop of the 1410x1920 portrait centers on the face; tune after viewing.
- Remove the unused `src/assets/headshot.jpg` once nothing else imports it.

## Optional ideas
- Use the same new photo on the Payments page for consistency.
