# Project Goals

Develop an interactive landing page for a business that communicates its brand story through engaging visuals and interactive experiences.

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

Understand the design system, responsive layouts, available visual assets, and GSAP animation behavior before starting implementation.

### 2. Implement an Initial Loading Screen

Add a loading screen that appears when users first access the website or refresh the page.

**Loading Screen Design:**

1. Display a clean white screen covering the entire viewport.
2. Place the Fore Coffee logo or an appropriate brand icon in the center.
3. Keep the loading screen visually minimal and consistent with the brand identity.

**Loading Behavior:**

- Display the loading screen while essential website assets are loading.
- Preload the assets required by the Hero Section, including images, fonts, and other critical visual resources.
- Ensure the Hero Section is ready before revealing the main content.
- Hide the loading screen smoothly once the required assets have loaded.
- Prevent the loading screen from getting stuck if an asset fails to load.
- Handle loading states correctly during initial access and page refresh.
- Avoid unnecessary delays after all critical assets are ready.


Content :

1. title : Grind The  Essentials

  desciption : Dibuat dari biji kopi Indonesia pilihan untuk pengalaman minum kopi terbaik setiap hari
  
  
2. Fore Grind Master 2023
Kompetisi tahunan bergengsi untuk barista Fore Coffee di seluruh Indonesia
link video : https://www.youtube.com/watch?v=VyRXUnCSXUM

3. The 1st Fore Coffee Store
That Embrace Sustainability
Dibuat dari 450kg plastik daur ulang,  berlokasi di Kuningan City, Jakarta




**Important:**

The loading screen should only wait for essential assets required to render the initial Hero Section. Do not unnecessarily block the website while loading non-critical or below-the-fold resources.

### 3. Develop the Hero Section

For the first development stage, focus exclusively on building the Hero Section, including its hero image and description.

**Requirements:**

- Follow the layouts provided in the reference PDFs.
- Make the Hero Section fully responsive across desktop, tablet, and mobile devices.
- Use `fore-hero-gsap-demo.html` as the animation reference.
- Preserve the design direction and visual identity defined in the provided references.
- Use the available assets from the public folder.
- Ensure the Hero Section is displayed only after the initial loading process is complete.

### Important Constraints

- Focus only on the initial loading screen and Hero Section.
- Do not add any other landing page sections.
- Do not introduce unrelated visual elements.
- Preserve the existing Next.js project architecture.
- Prioritize visual accuracy, responsive behavior, and smooth transitions.

**The loading screen and Hero Section are the only components to be implemented in this development stage.**