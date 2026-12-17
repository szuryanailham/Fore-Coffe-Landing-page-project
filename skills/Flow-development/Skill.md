# Project Goals

Develop an interactive landing page for Fore Coffee that communicates its brand story through engaging visuals, interactive experiences, and compelling content.

## Role

Act as a Senior Creative Frontend Developer using the `nextjs-creative-frontend` skill.

## Tasks

### 1. Analyze Design References and Assets

Inspect and analyze all reference files inside:

`Fore-landing-page/refrensi/`

The files include:

- `design-palette.pdf`
- `desktop-design.pdf`
- `tablet-design.pdf`
- `mobile.pdf`
- `fore-hero-gsap-demo.html`

Also inspect all available assets inside:

`landing-page-Fore-Coffe/Fore-landing-page/public/`

Understand the following before starting implementation:

- Brand identity and color palette.
- Typography and visual hierarchy.
- Desktop, tablet, and mobile layouts.
- Available images, logos, icons, and fonts.
- GSAP animation behavior and timeline.
- Existing project architecture and dependencies.

Use the provided references as the primary design direction.

### 2. Implement an Initial Loading Screen

Add a loading screen that appears when users first access the website or refresh the page.

**Loading Screen Design:**

1. Display a clean white screen covering the entire viewport.
2. Place the Fore Coffee logo or an appropriate brand icon in the center.
3. Keep the design minimal and consistent with the brand identity.

**Loading Behavior:**

- Display the loading screen while essential Hero Section assets are loading.
- Preload critical images, fonts, and visual resources.
- Ensure the Hero Section is ready before revealing the main content.
- Hide the loading screen smoothly once essential assets are ready.
- Prevent the loading screen from getting stuck if an asset fails.
- Avoid unnecessary delays after critical assets have loaded.
- Handle initial access and page refresh correctly.

Only block the initial display while essential assets are loading. Do not wait for non-critical or below-the-fold resources.

### 3. Develop the Hero Section and Brand Story

For this development stage, focus on the Hero Section and its associated brand content.

Use the following content:

**A. Main Hero Content**

Title:

Grind The Essentials

Description:

Dibuat dari biji kopi Indonesia pilihan untuk pengalaman minum kopi terbaik setiap hari.

**B. Fore Grind Master 2023**

Title:

Fore Grind Master 2023

Description:

Kompetisi tahunan bergengsi untuk barista Fore Coffee di seluruh Indonesia.

Video reference:

https://www.youtube.com/watch?v=VyRXUnCSXUM

Integrate the video using an appropriate visual preview or video interaction that follows the provided design references.

**C. Sustainability Story**

Title:

The 1st Fore Coffee Store That Embraces Sustainability

Description:

Dibuat dari 450 kg plastik daur ulang, berlokasi di Kuningan City, Jakarta.

Present this content as part of the brand storytelling experience, following the visual direction in the reference designs.

### 4. Implement the Top Coffee Menu

Add a coffee menu navigation or interactive menu presentation based on the reference PDFs.

For the initial implementation, display these three products:

**Product 1 — Iced Manuka Americano**

Price: Rp 29.000

Description:

Americano dengan madu Manuka yang pas untuk jadi energy booster.

**Product 2 — Iced Dirty Matchapresso**

Price: Rp 31.000

Description:

Kombinasi matcha dan espresso yang bold, satukan dua dunia untuk bangkitkan semangatmu!

**Product 3 — Iced Aceh Gayo**

Price: Rp 24.000

Description:

Kopi aromatik dengan taste notes coklat, butterscotch, dan rempah.

**Design and Interaction Requirements:**

- Follow the visual style and layout references provided in the PDFs.
- Use the available product images from the public assets folder.
- Present product names, prices, and descriptions clearly.
- Create an attractive and consistent product presentation.
- Ensure the menu works responsively across desktop, tablet, and mobile.
- Use subtle and meaningful interactions where appropriate.

**Important Adjustment:**

Treat the coffee menu as part of the existing Hero Section experience or its integrated top-level navigation, depending on the reference layout.

Do not create an entirely new landing page section if the provided design references indicate that the menu belongs within the Hero Section or its navigation.

Preserve the reference layout while adapting the content to accommodate the three products.

### 5. Hero Section Development Requirements

- Follow the layouts provided in the reference PDFs.
- Make the Hero Section fully responsive across desktop, tablet, and mobile.
- Use `fore-hero-gsap-demo.html` as the primary animation reference.
- Preserve Fore Coffee's visual identity.
- Use available assets from the public folder.
- Ensure the Hero Section appears only after the initial loading process is complete.
- Maintain smooth transitions between loading and the main Hero Section.
- Integrate the brand storytelling and coffee menu without compromising the original visual hierarchy.

### Important Constraints

- Analyze the references before implementation.
- Focus on the loading screen and the specified Hero Section experience.
- Do not add unrelated sections or content.
- Do not fabricate business information or assets.
- Preserve the existing Next.js architecture.
- Avoid unnecessary dependencies.
- Prioritize responsive behavior, visual accuracy, and animation performance.
- Validate the implementation before reporting completion.

## Definition of Done

The implementation is complete when:

1. The loading screen works during initial access and refresh.
2. Essential Hero Section assets are loaded before the main content appears.
3. The Hero Section follows the supplied design references.
4. The brand story content is correctly presented.
5. The Fore Grind Master 2023 video is integrated appropriately.
6. The sustainability story is included.
7. The three coffee products are displayed correctly.
8. Desktop, tablet, and mobile layouts work properly.
9. GSAP animations work smoothly.
10. No critical console errors or hydration issues exist.

**Development Scope:** Implement only the initial loading screen and the specified Hero Section experience. Do not proceed with additional landing page sections until instructed.