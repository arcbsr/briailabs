# Britailabs Company Website

A modern, responsive company website for Britailabs - a London-based software development company.

## Features

- **Modern Design**: Clean, minimal layout with blue and orange color theme
- **Responsive**: Mobile-first design that works on all devices
- **Animations**: Smooth animations using Framer Motion
- **SEO Optimized**: Proper meta tags and structured data
- **Accessibility**: Built with accessibility best practices

## Pages

- **Home**: Company introduction, services overview, and call-to-action
- **Contact**: Contact information, WhatsApp integration, and pricing inquiry form
- **Careers**: Job opportunities, benefits, and application process

## Technologies Used

- **Frontend**: React, Next.js 14, TypeScript
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## Services Showcased

### Frontend Development
- React
- Laravel
- Flutter
- Android
- iOS

### Backend Development
- Python
- Java
- Node.js
- PHP

### Advanced Solutions
- AI Automation
- Machine Learning
- Databases
- Security

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd frontend
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── app/
│   ├── contact/
│   │   └── page.tsx          # Contact page
│   ├── careers/
│   │   └── page.tsx          # Careers page
│   ├── globals.css           # Global styles
│   ├── layout.tsx           # Root layout with navigation and footer
│   └── page.tsx             # Home page
├── components/
│   ├── Navigation.tsx        # Navigation component
│   └── Footer.tsx           # Footer component
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## Contact Information

- **Email**: contact@britailabs.co.uk
- **Careers**: job@britailabs.co.uk
- **WhatsApp**: +44 20 7946 0958
- **Location**: London, UK

## Customization

### Colors
The website uses a blue and orange color scheme defined in `tailwind.config.js`:
- Primary Blue: `#2563eb` (blue-600)
- Secondary Orange: `#f97316` (orange-500)

### Content
Update the following files to customize content:
- `app/page.tsx` - Home page content
- `app/contact/page.tsx` - Contact information and form
- `app/careers/page.tsx` - Job listings and company info
- `components/Footer.tsx` - Footer links and information

## Deployment

The website is ready for deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

## License

© 2024 Britailabs. All rights reserved.
