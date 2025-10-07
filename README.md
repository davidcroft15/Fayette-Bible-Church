# Fayette Bible Church Website

A modern, responsive website for Fayette Bible Church built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

- 🎨 Modern, responsive design inspired by Elevation Church
- ⚡ Built with React 18 + TypeScript + Vite
- 🎨 Styled with Tailwind CSS
- 🎬 Smooth animations with Framer Motion
- 🗄️ Backend powered by Supabase
- 📱 Fully responsive design
- 🚀 Optimized for performance and SEO
- 🔄 Advanced cache busting strategies

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Build Tool**: Vite
- **Deployment**: Vercel

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Go to your Supabase dashboard
2. Navigate to the SQL Editor
3. Run the SQL commands from `database-schema.sql`
4. This will create all necessary tables and sample data

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
VITE_SUPABASE_URL=https://drqgspfhpdimzegrkhmo.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
VITE_APP_VERSION=1.0.0
```

### 4. Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation header
│   ├── Footer.tsx      # Site footer
│   └── ScrollToTop.tsx # Scroll to top button
├── pages/              # Page components
│   ├── Home.tsx        # Homepage
│   ├── About.tsx       # About page
│   ├── Sermons.tsx     # Sermons page
│   ├── Events.tsx      # Events page
│   ├── School.tsx      # School page
│   └── Contact.tsx     # Contact page
├── hooks/              # Custom React hooks
│   └── useSupabase.ts  # Supabase data hooks
├── lib/                # Utility libraries
│   └── supabase.ts     # Supabase client
├── types/              # TypeScript type definitions
│   └── index.ts        # Main types
├── utils/              # Utility functions
│   └── serviceWorker.ts # Service worker management
└── assets/             # Static assets
    └── images/         # Image files
```

## Cache Busting Features

The website includes advanced cache busting strategies:

- **File Hashing**: All assets are automatically hashed during build
- **Service Worker**: Manages cache updates and prompts for refresh
- **Version Tagging**: Site version displayed in footer
- **HTTP Headers**: Optimized cache headers via Vercel configuration

## Deployment

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

The `vercel.json` file includes optimized cache headers and build configuration.

## Content Management

### Adding Leadership Photos

1. Add photos to `public/images/leadership/`
2. Update the `image` property in `src/pages/About.tsx` leadership array
3. Use relative paths like `/images/leadership/pastor-john.jpg`

### Managing Content

- **Sermons**: Manage through Supabase dashboard or admin interface
- **Events**: Add/edit events in the events table
- **Leadership**: Update leadership information in the leadership table
- **School Programs**: Manage school programs in the school_programs table

## Customization

### Colors and Branding

Edit `tailwind.config.js` to customize:
- Primary colors (church branding)
- Secondary colors
- Accent colors
- Fonts and typography

### Content Updates

- **Homepage**: Edit `src/pages/Home.tsx`
- **About Page**: Edit `src/pages/About.tsx`
- **Contact Info**: Edit `src/components/Footer.tsx`
- **Navigation**: Edit `src/components/Header.tsx`

## Performance Features

- ⚡ Vite for fast development and building
- 🎨 Tailwind CSS for optimized styling
- 📦 Code splitting and lazy loading
- 🖼️ Optimized images and assets
- 🔄 Service worker for offline functionality
- 📱 Mobile-first responsive design

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - see LICENSE file for details

## Support

For technical support or questions, please contact the development team.
