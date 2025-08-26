# Etoot Website - Futuristic IoT Temperature Monitoring

A cutting-edge, immersive website for Etoot – a leading IoT-based real-time temperature monitoring company in Israel. This website combines futuristic design with cutting-edge technology to showcase the future of smart monitoring and IoT connectivity.

## 🚀 Features

### 🎨 Futuristic Design
- **Cyberpunk-inspired UI** with neon grids, holographic effects, and neon gradients
- **Tesla-style minimalism** combined with NFT/Web3 energy
- **Immersive animations** using Framer Motion and GSAP
- **Responsive design** optimized for all devices

### 🌐 IoT Ecosystem Showcase
- **Real-time sensor animations** with floating nodes and data streams
- **Interactive IoT grid** background with animated connections
- **Live dashboard demonstrations** showing temperature monitoring
- **Product showcase** with futuristic 3D-style icons

### 📱 App Demonstration
- **Real-time alert notifications** with animated phone mockups
- **Data export animations** with interactive charts
- **Live temperature dashboard** with animated gauges
- **App Store/Google Play** download CTAs

### 🔧 Technical Features
- **Next.js 15** with React 18 and TypeScript
- **TailwindCSS** with custom futuristic design system
- **Framer Motion** for smooth animations
- **GSAP** for advanced animations and scroll effects
- **Hebrew RTL support** with English LTR option
- **Accessibility features** (contrast, font size, keyboard nav)

### 📞 Contact & Communication
- **Floating WhatsApp button** with expandable chat interface
- **Contact form** with email integration
- **Interactive contact information** with animated icons
- **Business hours** and support details

## 🛠️ Tech Stack

- **Framework**: Next.js 15 + React 18
- **Styling**: TailwindCSS with custom design tokens
- **Animations**: Framer Motion + GSAP
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Notifications**: React Hot Toast
- **Language**: TypeScript
- **Deployment**: Vercel/Netlify ready

## 📁 Project Structure

```
etoot-website/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles with TailwindCSS
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Main page component
│   └── providers.tsx      # Context providers
├── components/             # React components
│   ├── HeroSection.tsx    # Hero section with IoT grid
│   ├── AboutSection.tsx   # About and ecosystem info
│   ├── AppShowcaseSection.tsx # App demonstrations
│   ├── IoTEcosystemSection.tsx # Hardware showcase
│   ├── ProductsSection.tsx # Products and services
│   ├── CustomersSection.tsx # Testimonials and clients
│   ├── ContactSection.tsx # Contact form and info
│   ├── Footer.tsx         # Footer with accessibility
│   ├── FloatingWhatsApp.tsx # WhatsApp contact button
│   ├── AccessibilityButton.tsx # Accessibility controls
│   ├── SensorNode.tsx     # IoT sensor animations
│   └── DataStream.tsx     # Data flow animations
├── lib/                   # Utility functions
│   └── utils.ts           # Helper functions
├── public/                # Static assets
├── tailwind.config.js     # TailwindCSS configuration
├── next.config.js         # Next.js configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/etoot-website.git
   cd etoot-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Key Sections

### 1. Hero Section
- Animated IoT grid background
- Floating sensor nodes with pulsing effects
- Data streams showing real-time connectivity
- Holographic overlay effects
- Futuristic typography with neon glow

### 2. About Section
- Mission statement with IoT ecosystem infographic
- Step-by-step data flow visualization
- Key features with animated icons
- Responsive grid layout

### 3. App Showcase
- Interactive demo carousel
- Real-time alert notifications
- Data export animations
- Live dashboard with temperature gauge
- App download buttons

### 4. IoT Ecosystem
- Current hardware components
- Future product roadmap
- Animated connection visualization
- Technical specifications

### 5. Products & Services
- Detailed product information
- Technical specifications
- Feature comparisons
- Integration showcase

### 6. Customers & Testimonials
- Client logo grid
- Interactive testimonial slider
- Success metrics
- Industry representation

### 7. Contact Section
- Interactive contact form
- Business information
- Office hours
- Support details

## 🌟 Design System

### Colors
- **Primary**: Neon blue (#00f5ff)
- **Secondary**: Neon green (#00ff41), purple (#bf00ff), pink (#ff0080)
- **Background**: Cyber dark (#0a0a0a), cyber light (#1a1a1a)
- **Text**: White, gray variations

### Typography
- **Hebrew**: Heebo font family
- **English**: Varela Round font family
- **Headings**: Large, bold with neon effects
- **Body**: Clean, readable with proper contrast

### Animations
- **Hover effects**: Scale, glow, color transitions
- **Scroll animations**: Fade in, slide up, parallax
- **Loading states**: Skeleton screens, progress indicators
- **Micro-interactions**: Button clicks, form submissions

## 📱 Responsive Design

- **Mobile-first** approach
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch-friendly** interactions
- **Optimized performance** across devices

## ♿ Accessibility Features

- **High contrast mode** toggle
- **Font size adjustment** (small, normal, large, xl)
- **Keyboard navigation** support
- **Screen reader** compatibility
- **RTL/LTR language** support
- **WCAG 2.1 AA** compliance

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository
2. Configure build settings
3. Deploy automatically on push

### Netlify
1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `.next`

### Environment Variables
Create a `.env.local` file:
```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_CONTACT_EMAIL=info@etoot.com
NEXT_PUBLIC_WHATSAPP_NUMBER=97231234567
```

## 🔧 Customization

### Colors
Edit `tailwind.config.js` to modify the color palette:
```javascript
colors: {
  neon: {
    blue: '#00f5ff',
    green: '#00ff41',
    purple: '#bf00ff',
    // Add your custom colors
  }
}
```

### Animations
Modify animation timings in `tailwind.config.js`:
```javascript
animation: {
  'glow': 'glow 2s ease-in-out infinite alternate',
  'float': 'float 6s ease-in-out infinite',
  // Customize or add new animations
}
```

### Content
Update Hebrew and English content in component files:
- `components/HeroSection.tsx`
- `components/AboutSection.tsx`
- Other section components

## 📊 Performance Optimization

- **Image optimization** with Next.js Image component
- **Code splitting** and lazy loading
- **CSS optimization** with TailwindCSS
- **Bundle analysis** and optimization
- **Lighthouse** score optimization

## 🧪 Testing

```bash
# Run linting
npm run lint

# Type checking
npm run type-check

# Build testing
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:
- **Email**: info@etoot.com
- **Phone**: +972-3-123-4567
- **Website**: [https://etoot.com](https://etoot.com)

## 🙏 Acknowledgments

- **Framer Motion** for amazing animations
- **GSAP** for advanced animation capabilities
- **TailwindCSS** for the utility-first CSS framework
- **Next.js team** for the amazing React framework
- **Israel tech community** for inspiration and support

---

**Built with ❤️ in Israel for the future of IoT monitoring**
