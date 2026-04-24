# Nikolai Strom - Personal Portfolio Website

A modern, responsive personal portfolio website built with React, TypeScript, and Vite. This website showcases my professional experience as a Software Engineer specializing in Python backend development.

## 🚀 Features

- **Modern Design**: Clean, minimalist design with smooth animations
- **Responsive**: Mobile-first design that works perfectly on all devices
- **Smooth Scrolling**: Seamless navigation between sections
- **Contact Form**: Integrated contact form with Formspree
- **TypeScript**: Full type safety throughout the application
- **Performance Optimized**: Fast loading and smooth interactions

## 📱 Sections

1. **Header**: Professional introduction with contact information and social links
2. **About**: Professional summary with key highlights
3. **Skills**: Technical skills organized by category
4. **Experience**: Detailed work experience with expandable sections
5. **Education**: Academic background and certifications
6. **Portfolio**: Key projects with detailed descriptions
7. **Contact**: Contact form and social media links
8. **Footer**: Additional navigation and information

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, CSS-in-JS
- **Build Tool**: Vite
- **Styling**: Custom CSS with CSS Grid and Flexbox
- **Form Handling**: Formspree integration
- **Icons**: Custom SVG icons
- **Fonts**: Inter font family

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cv-site
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
cv-site/
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx
│   │   ├── Navigation.tsx
│   │   ├── Summary.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Education.tsx
│   │   ├── Portfolio.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── data/               # Data and configuration
│   │   └── personalInfo.ts
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   ├── styles/             # Global styles
│   │   └── index.css
│   ├── App.tsx             # Main application component
│   └── main.tsx            # Application entry point
├── public/                 # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
└── README.md               # This file
```

## 🎨 Customization

To customize this website for your own use:

1. **Update Personal Information**: Modify `src/data/personalInfo.ts` with your details
2. **Change Colors**: Update the CSS custom properties in the component styles
3. **Add Sections**: Create new components and add them to `App.tsx`
4. **Modify Styling**: Update the CSS-in-JS styles in each component

## 📧 Contact Form

The contact form is integrated with Formspree. To use your own Formspree endpoint:

1. Sign up at [Formspree](https://formspree.io/)
2. Create a new form
3. Replace the form action URL in `src/components/Contact.tsx`

## 🌐 Deployment

This website can be deployed to any static hosting service:

- **Vercel**: Connect your GitHub repository
- **Netlify**: Drag and drop the `dist` folder
- **AWS S3**: Upload the `dist` folder to an S3 bucket

### GitHub Pages (this repo)

The app uses `base: '/nikolai-strom-portfolio/'` in `vite.config.ts` so asset paths match GitHub Pages under that repository name.

1. `npm run build`
2. `npm run deploy` — publishes `dist` to the `gh-pages` branch via the `gh-pages` package

In the GitHub repo: **Settings → Pages**, set the source branch to **`gh-pages`** at **`/` (root)**. After deploy, the site updates within a minute or two (hard-refresh if you see a cached build).

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Nikolai Strom**
- Email: nikolai.strom87@gmail.com
- LinkedIn: [Nikolai Strom](https://linkedin.com/in/nikolai-strom)
- GitHub: [Kollaider](https://github.com/Kollaider)
- Telegram: [@Strom3000](https://t.me/Strom3000)

---

Built with ❤️ using React, TypeScript, and Vite.
