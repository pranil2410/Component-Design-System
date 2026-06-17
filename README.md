# Premium Component Design System & UI Kit

A professional, portfolio-grade React + TypeScript component library and interactive design system showcase application. Built from the ground up utilizing Vite, SASS/SCSS Modules, Lucide React, and Storybook.

This project demonstrates clean React component architecture, robust custom hook state management, WCAG 2.1 AA compliant accessibility patterns, and a flexible design token system.

## 🚀 Key Features

- **21 Reusable Components**: Buttons, Inputs, Custom Dropdowns, Modals, Accordions, Sidebars, Toast Notifications, and more.
- **Dynamic Token Customizer**: An interactive control drawer allowing users to customize primary colors, border radii, and font families in real-time, compiled and applied globally via CSS custom properties.
- **Responsive Viewport Canvas**: Switch component preview widths (Desktop, Tablet, Mobile) right inside the browser showcase.
- **Interactive Props Playground**: Adjust component properties dynamically and copy the automatically updated TSX code blocks.
- **Mock Analytics Dashboard**: Animated SVG metrics charts showing package weight histories, WCAG score breakdown, and adoption percentages.
- **WCAG 2.1 AA Compliant**: Out-of-the-box keyboard navigation, visible focus rings, ARIA role descriptors, and screen reader announcements.
- **Fully Documented Storybook**: Integrated interactive controls (controls addon) and automated docs generation for all component folders.

---

## 🛠️ Tech Stack

- **Core**: React 18, TypeScript (strict type safety)
- **Styling**: SCSS Modules (Sass variables, mixins, global overrides)
- **Tooling & Dev Server**: Vite (HMR)
- **Documentation**: Storybook 10
- **Icons**: Lucide React

---

## 📦 Project Structure

```
src/
├── assets/           # Icons and SVG resources
├── components/       # Reusable component library
│   ├── Button/       # Component folder containing logic, styling, stories, and exports
│   │   ├── Button.tsx
│   │   ├── Button.module.scss
│   │   ├── Button.stories.tsx
│   │   └── index.ts
│   ├── Input/
│   ├── ...
├── context/          # State providers (ThemeContext, ToastContext)
├── showcase/         # Showcase Dashboard shell and subpanels
│   ├── ShowcaseDashboard.tsx
│   ├── AnalyticsDashboard.tsx
│   └── TokenCustomizer.tsx
├── styles/           # SCSS tokens and design variables
│   ├── _tokens.scss
│   ├── _mixins.scss
│   ├── _toast.scss
│   ├── variables.scss
│   └── global.scss
├── App.tsx           # Context injection and root rendering
└── main.tsx          # App entrypoint
```

---

## 💻 Getting Started

### Prerequisites
Make sure you have Node.js (v18.0.0 or higher) and npm installed on your system.

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/developer/ui-kit-design-system.git
   cd ui-kit-design-system
   ```

2. Install all dependencies:
   ```bash
   npm install
   ```

### Running the Showcase Dashboard
Launch the Vite development server to view the interactive Showcase page:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your web browser.

### Running Storybook
Launch isolated Storybook environment on port `6006` to inspect component documentation and stories:
```bash
npm run storybook
```
Open [http://localhost:6006](http://localhost:6006) to interact with component documentation.

### Production Build
Compile the library and dashboard for deployment:
```bash
npm run build
```
This builds static assets into the `dist/` directory.

---

## 🎨 Design Token Customizer (CSS Variables)

Colors and scales are configured using root-level CSS custom variables (`src/styles/variables.scss`).
For instance:
```css
:root {
  --primary-color: #6366f1;
  --radius-base: 8px;
  --font-sans: 'Inter', sans-serif;
}
```
When adjustments are made in the Showcase dashboard's customizer panel, React updates the stylesheet declarations on `document.documentElement` dynamically. This calculates hover/active variations for hex values on-the-fly.

---

## ♿ Accessibility & a11y Standards

Every component in this library is designed with WCAG AA standards in mind:
- **Keyboard Traps**: The `Modal` component traps browser focus bounds when active, preventing tab focus bleeding.
- **WAI-ARIA Tabs**: The `Tabs` component implements `aria-selected` and left/right keyboard arrow index switching.
- **Custom Select Interactivity**: The `Select` component supports ArrowUp/ArrowDown selection navigation, Escape closing, and proper listbox ARIA descriptors.
- **Visible Focus Indicator**: Utility class `.focus-ring` applies clear, highly visible focus rings across inputs and buttons.
