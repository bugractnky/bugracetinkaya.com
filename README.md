# Buğra Çetinkaya - Portfolio Website

A modern, responsive portfolio website built with Next.js, Tailwind CSS, and Contentful CMS, inspired by Anulika Joy's design.

## Features

- 🎨 Modern, clean design
- 📱 Fully responsive
- ⚡ Fast performance with Next.js
- 🎯 Smooth scrolling navigation
- 📧 Contact information and social links
- 🚀 Project showcase with technology tags
- 📝 Blog system with Contentful CMS
- 🔄 Real-time content updates
- 🖼️ Image optimization with Contentful

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **CMS**: Contentful
- **Deployment**: Ready for Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Contentful account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd bugracetinkaya.com
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Set up Contentful:
   - Create a Contentful account at [contentful.com](https://contentful.com)
   - Create a new space
   - Get your Space ID and API keys from Settings > API keys
   - Create a `.env.local` file with your Contentful credentials:

```env
CONTENTFUL_SPACE_ID=your_space_id
CONTENTFUL_ACCESS_TOKEN=your_access_token
CONTENTFUL_PREVIEW_TOKEN=your_preview_token
CONTENTFUL_MANAGEMENT_TOKEN=your_management_token
NODE_ENV=development
```

4. Set up Contentful content types and sample content:
```bash
npm run setup-contentful
```

5. Run the development server:
```bash
npm run dev
# or
yarn dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Content Management

### Contentful Setup

The project includes a setup script that automatically creates:
- Blog Post content type
- Project content type
- About content type
- Hero content type
- Sample content

### Managing Content

1. **Blog Posts**: Create, edit, and manage blog posts through Contentful
2. **Projects**: Add new projects with images, technologies, and links
3. **About**: Update your about section content
4. **Hero**: Customize the hero section

### Content Types

#### Blog Post
- Title, Slug, Excerpt, Content
- Featured Image
- Tags, Author
- Reading time (auto-calculated)

#### Project
- Title, Slug, Description
- Featured Image
- Technologies array
- GitHub URL, Live URL
- Featured flag, Category

#### About
- Title, Content
- Skills array
- Experience and Education arrays

#### Hero
- Title, Subtitle, Description
- CTA Text and Link
- Background Image

## Project Structure

```
├── components/          # React components
│   ├── Hero.tsx        # Hero section
│   ├── About.tsx       # About section
│   ├── Projects.tsx    # Projects showcase
│   ├── Blog.tsx        # Blog posts
│   ├── Contact.tsx     # Contact information
│   └── Navigation.tsx  # Navigation header
├── pages/              # Next.js pages
│   ├── _app.tsx        # App wrapper
│   └── index.tsx       # Home page
├── utils/              # Utility functions
│   ├── contentful.ts   # Contentful API client
│   └── analytics.ts    # Analytics utilities
├── scripts/            # Setup scripts
│   └── setup-contentful.js
├── styles/             # Global styles
│   └── globals.css     # Tailwind CSS imports
└── public/             # Static assets
```

## Customization

### Personal Information
Update the following through Contentful:
- Hero section content
- About section content
- Projects showcase
- Blog posts

### Styling
The website uses Tailwind CSS for styling. You can customize colors, fonts, and layout by modifying the Tailwind classes in the component files.

## Deployment

This project is ready to be deployed on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your Contentful environment variables to Vercel
4. Deploy automatically

### Environment Variables for Production

Make sure to add these environment variables to your production environment:
- `CONTENTFUL_SPACE_ID`
- `CONTENTFUL_ACCESS_TOKEN`
- `CONTENTFUL_PREVIEW_TOKEN` (optional, for preview mode)

## Contentful API

The project uses Contentful's Content Delivery API for fetching content and Content Management API for setup. Key features:

- **ISR (Incremental Static Regeneration)**: Content updates automatically
- **Type Safety**: Full TypeScript support
- **Image Optimization**: Automatic image optimization through Contentful
- **Rich Text**: Support for rich text content in blog posts

## License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ by Buğra Çetinkaya 