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
- 🔐 **Full Admin Portal** - Manage content without code
- 🎥 **Sermon Management** - Add/edit sermons and series
- 🖼️ **Image Upload** - Upload images directly from admin
- 📅 **Event Management** - Update church events
- ⚙️ **Settings Management** - Update contact info and schedules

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
├── components/              # Reusable UI components
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Site footer
│   ├── ScrollToTop.tsx     # Scroll to top button
│   ├── ProtectedRoute.tsx  # Auth wrapper for admin routes
│   └── YouTubeEmbed.tsx    # YouTube video player
├── pages/                  # Page components
│   ├── Home.tsx            # Homepage
│   ├── About.tsx           # About page
│   ├── Sermons.tsx         # Sermons listing page
│   ├── SermonSeries.tsx    # Individual sermon series page
│   ├── Events.tsx          # Events page
│   ├── Contact.tsx         # Contact page
│   ├── Ministries.tsx      # Ministries landing page
│   ├── Church.tsx          # Church ministry page
│   ├── SchoolMinistry.tsx  # School ministry page
│   ├── YouthChildren.tsx   # Youth & children page
│   └── admin/              # Admin portal pages
│       ├── Login.tsx       # Admin login
│       ├── Dashboard.tsx   # Admin dashboard
│       ├── SermonManagement.tsx      # Sermon series list
│       ├── SermonSeriesForm.tsx      # Create/edit series
│       ├── SermonList.tsx            # Sermons in a series
│       ├── SermonForm.tsx            # Create/edit sermon
│       ├── EventsManagement.tsx      # Events management
│       ├── Settings.tsx              # Church settings
│       └── ContentManagement.tsx     # Content management
├── hooks/                  # Custom React hooks
│   └── useSupabase.ts      # Supabase data hooks
├── lib/                    # Utility libraries
│   └── supabase.ts         # Supabase client
├── types/                  # TypeScript type definitions
│   └── index.ts            # Main types
├── utils/                  # Utility functions
│   └── serviceWorker.ts    # Service worker management
└── assets/                 # Static assets
    └── images/             # Image files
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

## 🔐 Admin Portal

This website includes a full-featured admin portal for managing content without touching code!

### Quick Start

1. **Set up storage**: Run `setup-storage-bucket.sql` in Supabase
2. **Create admin user**: Add user in Supabase Authentication
3. **Login**: Visit `/admin/login` with your credentials
4. **Start managing**: Add sermons, upload images, update content

### Documentation

- **📚 [Quick Start Guide](ADMIN_QUICK_START.md)** - Get up and running in 10 minutes
- **📖 [Complete Guide](ADMIN_PORTAL_GUIDE.md)** - Detailed usage instructions
- **🎯 [Features Overview](ADMIN_PORTAL_FEATURES.md)** - Visual guide to all features
- **📋 [Summary](ADMIN_PORTAL_SUMMARY.md)** - Complete feature list
- **⚙️ [Setup Instructions](ADMIN_SETUP.md)** - Detailed setup steps

### What You Can Do

- ✅ **Sermon Management**
  - Create/edit/delete sermon series
  - Add/edit/delete individual sermons
  - Upload sermon series images
  - Activate/deactivate series
  - Manage YouTube video links

- ✅ **Image Upload**
  - Upload images directly from browser
  - Automatic storage in Supabase
  - Image preview and management
  - Recommended sizes provided

- ✅ **Events Management**
  - View current events
  - Instructions for updating events
  - Sunday service auto-updates

- ✅ **Settings & Content**
  - Update contact information
  - Manage service schedules
  - Edit page content
  - View all editable pages

### Admin Portal Routes

- `/admin/login` - Login page
- `/admin/dashboard` - Main dashboard
- `/admin/sermons` - Sermon management
- `/admin/events` - Events management
- `/admin/settings` - Church settings
- `/admin/content` - Content management

### Security

- 🔒 Authentication required for all admin routes
- 🔒 Protected routes with session management
- 🔒 Supabase Row Level Security (RLS)
- 🔒 Secure password storage
- 🔒 Session expiration after 7 days

## Content Management

### Adding Leadership Photos

1. Add photos to `public/images/leadership/`
2. Update the `image` property in `src/pages/About.tsx` leadership array
3. Use relative paths like `/images/leadership/pastor-john.jpg`

### Managing Content (Non-Admin)

- **Sermons**: Use admin portal (recommended) or Supabase dashboard
- **Events**: Edit `src/pages/Events.tsx` for customizable events
- **Contact Info**: Edit `src/pages/Contact.tsx` and `src/components/Footer.tsx`
- **Service Schedule**: Edit `src/pages/Church.tsx`
- **Page Content**: Edit respective page files in `src/pages/`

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
