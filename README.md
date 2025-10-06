# 🚀 Vivek Shaw - Portfolio Website

A modern, interactive portfolio website showcasing my skills as a full-stack developer. Built with cutting-edge web technologies to create an immersive user experience.

## ✨ Features

- **Interactive 3D Elements** - Powered by Three.js and React Three Fiber
- **Smooth Animations** - GSAP animations for fluid user interactions
- **Responsive Design** - Optimized for all device sizes
- **Modern UI/UX** - Clean, professional design with smooth scrolling
- **Performance Optimized** - Built with Vite for fast loading times
- **Accessibility** - Following web accessibility best practices

## 🛠️ Tech Stack

### Frontend

- **React 19** - Latest React with modern hooks and features
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js

### Animation & Interaction

- **GSAP** - Professional-grade animation library
- **Lenis** - Smooth scroll library
- **React Scroll** - Scroll-based navigation

### Development Tools

- **ESLint** - Code linting and quality
- **React DevTools** - Development debugging

## 🎯 Sections

1. **Hero** - Interactive 3D landing section
2. **Services** - Overview of development services
3. **About** - Personal background and skills
4. **Works** - Portfolio projects showcase
5. **Contact** - Get in touch section

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/aww-portfolio.git
cd aww-portfolio
```

2. **Install dependencies**

```bash
npm install
```

3. **Start development server**

```bash
npm run dev
```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## 📝 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 🎨 Customization

### Adding New Projects

Edit `src/constants/index.js` to add new projects to the works section:

```javascript
export const projects = [
  {
    name: "Project Name",
    description: "Project description",
    image: "/path/to/image.jpg",
    technologies: ["React", "Node.js"],
    liveUrl: "https://project-url.com",
    githubUrl: "https://github.com/username/repo",
  },
];
```

### Modifying Animations

Animation configurations can be found in individual component files using GSAP and React Three Fiber.

### Styling

This project uses Tailwind CSS. Customize the design by:

- Editing `tailwind.config.js` for theme customization
- Modifying component classes in JSX files

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AnimatedHeaderSection.jsx
│   ├── AnimatedTextLines.jsx
│   └── Planet.jsx
├── sections/           # Main page sections
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── Services.jsx
│   ├── About.jsx
│   ├── Works.jsx
│   └── Contact.jsx
├── constants/          # Static data and configurations
│   └── index.js
├── App.jsx            # Main application component
├── main.jsx           # Application entry point
└── index.css          # Global styles
```

## 🌟 Key Features Explained

### 3D Interactive Elements

- Planet animation in hero section
- Smooth 3D transformations
- Interactive hover effects

### Smooth Scrolling

- Lenis integration for buttery smooth scrolling
- Section-based navigation
- Scroll-triggered animations

### Responsive Design

- Mobile-first approach
- Breakpoint-specific layouts
- Touch-friendly interactions

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](../../issues).

## 📞 Contact

**Vivek Shaw**

- Email: vivekkrsahu2004@gmail.com
- LinkedIn: [Your LinkedIn Profile]
- GitHub: [Your GitHub Profile]

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Three.js](https://threejs.org/) for 3D graphics
- [GSAP](https://greensock.com/gsap/) for animations
- [React Three Fiber](https://github.com/pmndrs/react-three-fiber) for React Three.js integration
- [Tailwind CSS](https://tailwindcss.com/) for styling

---

⭐ If you found this project helpful, please give it a star on GitHub!
