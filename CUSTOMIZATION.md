# Customization Guide - PortfolioHub

This guide will help you personalize the portfolio website with your company's information.

## 1. Updating Basic Company Information

### Homepage Content
Edit `src/pages/Home.jsx`:
- Update the company vision statement
- Update the company mission statement
- Modify the "About Us" description

### Footer Information
Edit `src/components/Footer.jsx`:
```javascript
- Email address
- Phone number
- Physical address
- Social media links (if needed)
```

### Header/Logo
Edit `src/components/Header.jsx`:
```javascript
<h1>Your Company Name</h1>  // Change "PortfolioHub"
```

## 2. Adding Team Members

In `src/pages/Home.jsx`, modify the `teamMembers` array:

```javascript
const teamMembers = [
  {
    id: 1,
    name: 'John Doe',
    role: 'Creative Director',
    image: 'path/to/image.jpg'  // Add your image path
  },
  // Add more team members...
];
```

## 3. Customizing Services

### Main Services
In `src/pages/Services.jsx`, update the `mainServices` array:

```javascript
const mainServices = [
  {
    id: 1,
    title: 'Your Service Name',
    description: 'Service description here...',
    image: 'path/to/service/image.jpg'
  },
];
```

### Service Details
Update the `subServices` object with your specific offerings:

```javascript
const subServices = {
  1: [
    {
      id: 'service-id',
      title: 'Service Title',
      description: 'Service description...',
      icon: '🎨'  // Use emojis or import icon components
    },
  ],
};
```

## 4. Adding Projects

In `src/pages/Projects.jsx`, update the `projectCategories` array:

```javascript
const projectCategories = [
  {
    id: 1,
    title: 'Project Category Name',
    images: [
      'https://your-image-url-1.jpg',
      'https://your-image-url-2.jpg',
      'https://your-image-url-3.jpg',
    ]
  },
  // Add more categories...
];
```

**Note:** Replace placeholder image URLs with your actual project images.

## 5. Customizing Contact Forms

### For Creative Services Form
In `src/pages/Contact.jsx`, the form allows users to select:
- Web Development
- Mobile App Development
- Graphic Design
- Video Editing

You can modify these options in the select dropdown.

### For Entertainment Services Form
Similarly, modify the service options for:
- Speaker Rental (with occasion type and DJ option)
- Buy Musical Instruments

### Form Submission
The current implementation logs form data to the console. To integrate with a backend:

1. Update the `handleCreativeSubmit()` function
2. Update the `handleEntertainmentSubmit()` function
3. Add API calls to send data to your server

Example:
```javascript
const handleCreativeSubmit = (e) => {
  e.preventDefault();
  
  // Send to your backend
  fetch('/api/contact/creative', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(creativeFormData)
  })
  .then(response => response.json())
  .then(data => {
    alert('Thank you! We received your inquiry.');
    // Reset form
  });
};
```

## 6. Color Customization

Edit the CSS variables in `src/App.css`:

```css
:root {
  --primary-color: #2e7d32;      /* Main brand color (green) */
  --secondary-color: #66bb6a;    /* Accent color (light green) */
  --accent-color: #ffffff;       /* Highlight color (white) */
  --dark-bg: #ffffff;            /* Dark backgrounds (white for clean look) */
  --light-bg: #f1f8e9;           /* Light backgrounds (pale green) */
  --text-dark: #1e293b;          /* Main text color */
  --text-light: #64748b;         /* Secondary text color */
}
```

## 7. Adding Images

### Replacing Placeholder Images

1. **Team Members:**
   - Add team photos to `src/assets/`
   - Update the `image` property in the `teamMembers` array

2. **Services:**
   - Add service images to `src/assets/`
   - Update the `image` property in the `mainServices` array

3. **Projects:**
   - Add project images to `src/assets/`
   - Update URLs in the `projectCategories` array

### Using Local Images
Instead of placeholder URLs, import images:

```javascript
import teamMemberImage from '../assets/team-member.jpg';

const teamMembers = [
  {
    id: 1,
    image: teamMemberImage,  // Use imported image
  }
];
```

## 8. Styling Customization

Each page and component has its own CSS file in `src/styles/`:

- `Header.css` - Navigation styling
- `Footer.css` - Footer styling
- `Home.css` - Homepage sections
- `Services.css` - Services page
- `Projects.css` - Projects page
- `Contact.css` - Contact forms
- `ServiceCard.css` - Service card component
- `SubServiceCard.css` - Sub-service card component

### Common Changes:
- **Spacing:** Modify `padding` and `margin` values
- **Colors:** Update color values (use CSS variables)
- **Fonts:** Change `font-size` and `font-family`
- **Animations:** Adjust `transition` and animation properties

## 9. Adding More Pages

To add a new page:

1. Create a new component in `src/pages/MyPage.jsx`
2. Create a CSS file in `src/styles/MyPage.css`
3. Add the route in `src/App.jsx`:
```javascript
import MyPage from './pages/MyPage';

<Route path="/my-page" element={<MyPage />} />
```
4. Add navigation link in `src/components/Header.jsx`:
```javascript
<Link to="/my-page" className="nav-link">My Page</Link>
```

## 10. Mobile Responsiveness

The website is already responsive with media queries. If you need to adjust responsiveness:

Look for `@media (max-width: 768px)` in the CSS files and adjust breakpoints or styles as needed.

## 11. Performance Optimization

- Optimize images before uploading (use tools like TinyPNG)
- Use appropriate image formats (PNG for graphics, JPG for photos)
- Consider lazy loading for project images

## 12. SEO Optimization

Add meta tags in `index.html`:

```html
<meta name="description" content="Your company description">
<meta name="keywords" content="services you offer">
<meta name="author" content="Your Company">
<meta property="og:title" content="PortfolioHub">
<meta property="og:description" content="Your company description">
```

## 13. Deployment

To deploy your website:

1. Build the project:
```bash
npm run build
```

2. The `dist/` folder contains your production-ready files
3. Upload to your hosting provider (Netlify, Vercel, GitHub Pages, etc.)

## Need Help?

Refer to the component files for more detailed information on what can be customized. Each file has clear variable names and comments to help guide your edits.
