# 🚀 Kiran Dahake - Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Vite. Showcasing my projects, experience, and skills as a Backend Developer specializing in Python, Django, AI Agents, and more.

## ✨ Features

- **Modern UI/UX**: Clean, responsive design with dark/light theme support
- **Interactive Project Showcase**: Detailed views of freelancing projects and personal projects
- **Real-time Animations**: Smooth transitions and interactive elements
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Fast Performance**: Built with Vite for optimal loading speeds
- **Type-Safe**: Full TypeScript implementation for better code quality

## 🛠️ Tech Stack

### Frontend
- **React 18.2** - UI library
- **TypeScript 5.2** - Type safety
- **Vite 5.0** - Build tool and dev server
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **React Router DOM 6.21** - Client-side routing
- **TanStack Query 5.17** - Data fetching and caching
- **Lucide React** - Icon library
- **Radix UI** - Accessible component primitives
- **Sonner** - Toast notifications

### UI Components
- **shadcn/ui** - Re-usable component library
- **Class Variance Authority** - Component variants
- **Tailwind Merge** - Merge Tailwind classes
- **React Hook Form** - Form management
- **Zod** - Schema validation

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/kdahake-kd/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   └── *.md (project documentation files)
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   ├── About.tsx        # About section
│   │   ├── Contact.tsx      # Contact form
│   │   ├── Experience.tsx   # Work experience
│   │   ├── Footer.tsx       # Footer component
│   │   ├── FreelancingProjects.tsx  # Freelancing projects showcase
│   │   ├── Hero.tsx         # Hero section
│   │   ├── Navbar.tsx      # Navigation bar
│   │   ├── Projects.tsx     # Featured projects
│   │   ├── Skills.tsx      # Skills section
│   │   └── ThemeProvider.tsx # Theme context
│   ├── hooks/
│   │   ├── use-mobile.tsx  # Mobile detection hook
│   │   └── use-toast.ts    # Toast notification hook
│   ├── lib/
│   │   └── utils.ts        # Utility functions
│   ├── pages/
│   │   ├── index.tsx       # Home page
│   │   └── NotFound.tsx    # 404 page
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── vite.config.ts
└── README.md
```

## 🎨 Sections

1. **Hero** - Introduction and call-to-action
2. **Freelancing Projects** - Showcase of delivered client projects
3. **About** - Personal background and education
4. **Experience** - Professional work experience
5. **Featured Projects** - Personal projects and open-source contributions
6. **Skills** - Technical skills and technologies
7. **Contact** - Contact form and social links

## 📝 Project Documentation

The portfolio includes detailed documentation for projects:

- **Devotee Caring System** - `/public/devotee_caring_system.md`
- **Library Seat Booking System** - `/public/LIBRARY_SEAT_BOOKING_PROJECT.md`
- **Auto PR Review System** - `/public/PROJECT_DOCUMENTATION.md`

## 🔧 Configuration

### Environment Variables
No environment variables are required for basic setup. For production deployment, configure:

- Build output directory
- Base URL for assets
- API endpoints (if any)

### Tailwind Configuration
Custom theme colors and utilities are configured in `tailwind.config.ts`. The design system uses CSS variables for theming.

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deploy to Vercel
1. Push your code to GitHub
2. Import the repository in Vercel
3. Vercel will automatically detect Vite and configure the build

### Deploy to Netlify
1. Build command: `npm run build`
2. Publish directory: `dist`
3. Push to GitHub and connect to Netlify

### Deploy to GitHub Pages
```bash
npm run build
# Follow GitHub Pages deployment guide
```

## 📄 License

This project is private and proprietary. All rights reserved.

## 👤 Author

**Kiran Balu Dahake**
- Email: mekirandahake@gmail.com
- GitHub: [@kdahake-kd](https://github.com/kdahake-kd)
- LinkedIn: [Kiran Dahake](https://www.linkedin.com/in/kiran-dahake/)
- Website: [kdahakekd.me](https://kdahakekd.me)

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the component library
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [Lucide](https://lucide.dev/) for icons
- [Vite](https://vitejs.dev/) for the amazing build tool

---

⭐ If you like this project, feel free to star the repository!
