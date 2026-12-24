# Operations-Focused Hero and CTAs

## Copy and navigation changes

1. Update the homepage hero without changing its headline, photography, colors, typography, spacing, or overall layout.
   - Keep: “When growth gets messy, fix the systems behind it.”
   - Change the supporting copy to focus on streamlining operations, fixing broken workflows, and using AI where it saves time.
   - Change the primary button to “Book an Operations Audit,” leading to the existing booking page.
   - Change the secondary button to “Explore Services,” smoothly scrolling to the existing services section on the homepage.
   - Remove the website-packages button and the website-specific helper sentence beneath the buttons.

2. Refocus the mid-page banner on operations consulting.
   - Replace the website-packages message with direct copy about improving operations, simplifying workflows, and adopting AI without adding unnecessary complexity.
   - Replace “Explore Website Packages” with “Book an Operations Audit,” leading to the booking page.

3. Add a subtle “Website & Intake Builds” link to the footer, leading to the existing `/websites` page.
   - Place it with the small footer links near “Learn more about Beth.”
   - Preserve the existing footer design, social icons, “Pay Now” button, and copyright.

4. Leave the separate website packages page and the website link within the services section unchanged, since the requested removals apply to the hero and mid-page banner.

## Technical details

- Edit only `src/components/HeroSection.tsx`, `src/components/MidPageCtaSection.tsx`, and `src/components/FooterSection.tsx`.
- Reuse the existing `/book` route, `/websites` route, and `#services` section.
- Implement the hero’s smooth scrolling locally without changing global scrolling behavior.

## Verification

- Check the homepage in the browser at desktop and mobile widths.
- Confirm both operations-audit buttons open the booking page.
- Confirm “Explore Services” smoothly reaches the services section.
- Confirm website-package promotion is gone from the hero and mid-page banner.
- Confirm the footer’s “Website & Intake Builds” link opens the website packages page and the existing visual style remains intact.
