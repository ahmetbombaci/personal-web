# Ahmet Bombaci - Personal Portfolio

A modern, dark-themed personal website built with Next.js 14, featuring smooth animations, gradient accents, and a tech-forward aesthetic.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 📸 Adding Your Photo

1. Add your photo to the `public/` folder as `profile.jpg`
2. Recommended: Square aspect ratio (1:1), minimum 400x400px
3. The site will gracefully show "AB" initials if no photo is present

## 🌐 Deploy to Vercel

### Option 1: Via Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2: Via GitHub
1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project" → Select your repo
4. Vercel will auto-detect Next.js and deploy

### Option 3: Manual Upload
1. Go to [vercel.com/new](https://vercel.com/new)
2. Drag and drop this folder
3. Click Deploy

Your site will be live at: `https://ahmetbombaci.vercel.app`

## ✏️ Customization

### Update Content
Edit `app/page.js` to modify:
- Hero section text
- About section bio
- Experience timeline
- Skills/technologies
- Contact information

### Update Styling
Edit `app/globals.css` to modify:
- Color scheme (CSS variables at top)
- Typography
- Animations
- Layout spacing

### Key Files
```
├── app/
│   ├── globals.css    # All styles
│   ├── layout.js      # Page wrapper, meta tags
│   └── page.js        # Main content
├── public/
│   └── profile.jpg    # Your photo (add this!)
├── next.config.js     # Next.js config
└── package.json       # Dependencies
```

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** CSS with custom properties
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** JetBrains Mono + Outfit (Google Fonts)

## 📝 Editing with Claude Code CLI

After deploying, you can easily make changes:

```bash
# Open in Claude Code
claude code .

# Ask Claude to make changes like:
# "Update my job title to Senior Staff Engineer"
# "Add a new project to the experience section"
# "Change the accent color from cyan to blue"
```

## 🎨 Design Features

- **Dark theme** with gradient accents (cyan/purple/pink)
- **Animated glow orbs** and grid background
- **Glass morphism** card effects
- **Smooth scroll** navigation
- **Responsive** design for mobile
- **Code-inspired** typography and labels

---

Built with ❤️ using Next.js
