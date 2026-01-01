# Babatunde Yusuf Portfolio

A minimalist, modern portfolio website showcasing brand and graphic design work. Built with React, Vite, and Tailwind CSS, featuring smooth animations and an elegant design aesthetic.

## Features

- **Single Page Application** with React Router for seamless navigation
- **Smooth Animations** powered by Framer Motion
- **Responsive Design** optimized for all devices
- **Project Gallery** with video and image support
- **Dynamic Project Details** pages
- **Contact Form** with validation
- **Glassmorphism UI** elements
- **Clean, Minimalist Aesthetic**

## Technology Stack

- **React** 18.2.0 - UI library
- **Vite** 4.2.0 - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** 3.3.1 - Utility-first CSS framework
- **Framer Motion** 10.12.4 - Animation library
- **React Intersection Observer** 9.4.3 - Viewport detection for animations

## Installation

```bash
# Navigate to project directory
cd bafrekauiux-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

## Available Scripts

- `npm run dev` - Start development server (http://localhost:5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Project Structure

```bash
bafrekauiux-portfolio/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images, fonts, and media files
│   │   └── fonts/         # Neue Montreal font files
│   ├── components/        # Reusable components
│   │   └── Layout.jsx     # Main layout wrapper with nav and footer
│   ├── pages/             # Route pages
│   │   ├── Home.jsx       # Landing page with hero and projects
│   │   ├── About.jsx      # About page
│   │   ├── Contact.jsx    # Contact page with form
│   │   └── ProjectDetail.jsx  # Individual project details
│   ├── Hero/              # Hero section component
│   ├── NavBar/            # Navigation component
│   ├── Work/              # Projects grid and cards
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectDetails.js
│   │   └── Work.jsx
│   ├── Footer/            # Footer components
│   ├── contact-section/   # Contact section component
│   ├── App.jsx            # Router configuration
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles and Tailwind directives
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Design System

### Color Palette

| Color                    | Hex                        | Usage                              |
| ------------------------ | -------------------------- | ---------------------------------- |
| **Black**                | `#000000`                  | Primary text, buttons, backgrounds |
| **White**                | `#FFFFFF`                  | Backgrounds, button text           |
| **Gray 700**             | `#374151`                  | Secondary text                     |
| **Gray 600**             | `#4B5563`                  | Muted text, links                  |
| **Gray 200**             | `#E5E7EB`                  | Borders                            |
| **Neutral Gray**         | `#E8E5E4`                  | Pills, subtle backgrounds          |
| **Neutral Gray (Alpha)** | `rgba(232, 229, 228, 0.5)` | Glassmorphism effects              |

### Typography

#### Font Family

- **Primary**: Neue Montreal (Custom)
- **Fallback**: System fonts

#### Font Weights

- Regular: `400`
- Medium: `500`
- Semibold: `600`
- Bold: `700`

#### Type Scale

| Element        | Mobile | Tablet    | Desktop   | Line Height |
| -------------- | ------ | --------- | --------- | ----------- |
| **H1 (Hero)**  | 36px   | 48px      | 72px      | 1.2         |
| **H1 (Pages)** | 36px   | 48px      | 64px      | 1.2         |
| **H2**         | 24px   | 32px      | 32px      | 1.3         |
| **H3**         | 18px   | 20px      | 20px      | 1.4         |
| **Body**       | 16px   | 18px      | 18px-20px | 1.6-1.7     |
| **Small**      | 14px   | 14px-16px | 16px      | 1.5         |

### Spacing Scale

Tailwind's default spacing scale is used throughout:

- `gap-2` (8px) - Tight spacing
- `gap-4` (16px) - Standard spacing
- `gap-6` (24px) - Medium spacing
- `gap-8` (32px) - Large spacing
- `gap-[60px]` (60px) - Extra large sections

### Border Radius

- **Small elements**: `rounded-lg` (8px)
- **Pills/Buttons**: `rounded-full` (9999px)
- **Images/Cards**: `rounded-xl` (12px) / `rounded-2xl` (16px)

### Shadows

- **Subtle elements**: No explicit shadows, using glassmorphism instead
- **Focus states**: Border color transitions

## Design Language

### Animation Principles

#### Easing Function

All animations use a custom cubic-bezier easing for smooth, natural motion:

```javascript
ease: [0.2, 0.65, 0.3, 0.9];
```

#### Animation Durations

- **Fast**: 300ms - UI state changes (hover, focus)
- **Standard**: 1.3s - Content fade-ins
- **Slow**: 1.5s - Large content blocks

#### Stagger Children

Content sections animate with staggered timing:

```javascript
staggerChildren: 0.15 - 0.2; // seconds between child animations
```

#### Animation Variants

**Fade In from Bottom:**

```javascript
hidden: { opacity: 0, y: '2em' }
visible: { opacity: 1, y: '0em' }
```

**Fade In (Simple):**

```javascript
hidden: {
  opacity: 0;
}
visible: {
  opacity: 1;
}
```

### Interaction Patterns

#### Navigation

- Active state: White background with smooth transition
- Inactive state: Transparent with hover effect
- Fixed position with glassmorphism backdrop blur

#### Project Cards

- **Hover**: Overlay with backdrop blur appears
- **Video Cards**: Auto-play looping videos
- **Icon Animation**: Translate from bottom-right on hover
- **Mobile**: Always show title, no hover effects

#### Buttons

- **Primary**: Black background, white text, rounded-full
- **Hover**: Slight color shift (bg-gray-800)
- **Transition**: 300ms ease

#### Form Inputs

- **Default**: White background, gray border
- **Focus**: Black border
- **Error**: Red border and message
- **Success**: Green background message

### Visual Hierarchy

1. **Hero Headlines**: Largest, boldest text (72px desktop)
2. **Section Titles**: Medium-large, bold (32px)
3. **Body Content**: Comfortable reading size (18px)
4. **Metadata**: Smaller, lighter weight (14-16px)

### Glassmorphism Effect

Used in navigation bar:

```css
background: rgba(232, 229, 228, 0.5) / 50%
backdrop-filter: blur(12px)
```

### Scroll Animations

Components use Intersection Observer to trigger animations when:

- **Threshold**: 0.1 (10% visible)
- **Trigger**: Once per page load
- **Effect**: Fade in from bottom with stagger

## Routing Structure

- `/` - Home (Hero + Projects + Contact Section)
- `/about` - About page
- `/contact` - Contact page with form
- `/project/:id` - Dynamic project detail pages

## Component Patterns

### Layout Pattern

All pages wrapped in `<Layout>` component which includes:

- Fixed navigation bar
- Page content via `<Outlet>`
- Footer
- Shop button (floating)

### Animation Pattern

Most content sections follow this structure:

```jsx
<motion.section
  ref={ref}
  initial="hidden"
  animate={ctrls}
  variants={bodyAnimation}
>
  <motion.div variants={childAnimation}>{/* Content */}</motion.div>
</motion.section>
```

### Form Pattern

- Controlled components with state management
- Real-time validation on input change
- Clear error states below fields
- Success/error feedback above submit button
