# PortfolioHub - Company Portfolio Website

A modern, responsive React-based portfolio website showcasing company services, projects, team members, and contact forms.

## Features

✨ **Multiple Pages:**
- **Homepage**: About us, vision, mission, team members with pictures, and service summary
- **Services Page**: Two main service categories with expandable detailed views
  - Creative & Development Services (Web, App, Graphic Design, Video Editing)
  - Entertainment & Music Services (Speaker Rentals, Musical Instruments)
- **Projects Page**: Grid-based portfolio showcase with multiple project categories
- **Contact Page**: Dual forms for different service types with dynamic fields

🎨 **Design Features:**
- Beautiful gradient backgrounds and interactive effects
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Card-based layouts
- Professional color scheme

📱 **Responsive Components:**
- Header with sticky navigation
- Footer with company information
- Service cards with hover effects
- Team member cards
- Project grid layouts
- Interactive contact forms

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── ServiceCard.jsx
│   └── SubServiceCard.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   ├── Services.jsx
│   ├── Projects.jsx
│   └── Contact.jsx
├── styles/             # CSS files
│   ├── Header.css
│   ├── Footer.css
│   ├── ServiceCard.css
│   ├── SubServiceCard.css
│   ├── Home.css
│   ├── Services.css
│   ├── Projects.css
│   └── Contact.css
├── App.jsx            # Main app component with routing
├── App.css            # Global styles
└── main.jsx           # Entry point
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173/`

## Available Scripts

- `npm run dev` - Start the development server with hot reload
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint

## Customization

### Adding Team Members
Edit the `teamMembers` array in `src/pages/Home.jsx` to add or modify team member information:
```javascript
const teamMembers = [
  {
    id: 1,
    name: 'Member Name',
    role: 'Role',
    image: 'image-url'
  }
];
```

### Updating Services
Modify the `mainServices` and `subServices` objects in `src/pages/Services.jsx`

### Adding Projects
Update the `projectCategories` array in `src/pages/Projects.jsx` to add new project categories and images

### Customizing Contact Forms
Edit the forms in `src/pages/Contact.jsx` to modify form fields and validation

### Updating Company Information
- Footer content: Edit `src/components/Footer.jsx`
- About/Vision/Mission: Edit `src/pages/Home.jsx`

## Images and Assets

Currently, the project uses placeholder images. To use your own images:

1. Add your images to `src/assets/`
2. Update image paths in component files

## Color Scheme

The project uses a modern color palette with:
- Primary: #2e7d32 (Green)
- Secondary: #66bb6a (Light green)
- Accent: #ffffff (White)

You can customize these in `src/App.css`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- **React** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **CSS3** - Styling with variables and gradients

## Form Handling

The contact forms currently log data to the console. To integrate with a backend, update the submit handlers in `src/pages/Contact.jsx`

## License

This project is available for use and customization.
