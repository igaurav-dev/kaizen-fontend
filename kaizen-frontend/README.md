# Kaizen Frontend

A modern Next.js application with Tailwind CSS integration, built for continuous improvement.

## Features

- ⚡ **Next.js 14** - Latest React framework with App Router
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 📱 **Responsive Design** - Mobile-first approach
- 🌙 **Dark Mode** - Built-in dark mode support
- 🔧 **TypeScript** - Full type safety
- 🚀 **Fast Development** - Hot reload and optimized builds

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
kaizen-frontend/
├── app/                 # Next.js App Router
│   ├── globals.css     # Global styles with Tailwind
│   ├── layout.tsx      # Root layout component
│   └── page.tsx        # Home page
├── components/         # Reusable components
├── public/             # Static assets
├── tailwind.config.js  # Tailwind configuration
├── postcss.config.js   # PostCSS configuration
├── next.config.js      # Next.js configuration
└── tsconfig.json       # TypeScript configuration
```

## Customization

### Tailwind CSS

The project is configured with Tailwind CSS. You can customize the design system by editing `tailwind.config.js`.

### Dark Mode

Dark mode is automatically enabled based on system preferences. You can customize the dark mode styles in `app/globals.css`.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)

## Contributing

This project follows the Kaizen philosophy of continuous improvement. Feel free to contribute and make it better!
