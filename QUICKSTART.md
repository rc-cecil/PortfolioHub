# Quick Start Guide - PortfolioHub

Get your portfolio website up and running in minutes!

## 📦 Installation & Running

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The website will open at `http://localhost:5173/`

### Step 3: View Your Website
- **Home Page:** Navigate through the hero section, about us, vision, mission, team, and services summary
- **Services:** Click on service cards to expand and see detailed offerings
- **Projects:** Browse projects organized by category
- **Contact:** Fill out forms based on your service needs

## 🎨 Quick Customization (Top 5 Tasks)

### 1. Change Company Name
Edit `src/components/Header.jsx` (line ~7):
```javascript
<h1>Your Company Name</h1>
```

### 2. Update Homepage Text
Edit `src/pages/Home.jsx`:
- Vision: Line ~70
- Mission: Line ~80
- About Us: Line ~50

### 3. Add Your Team
Edit `src/pages/Home.jsx` (line ~23):
```javascript
const teamMembers = [
  {
    id: 1,
    name: 'Your Name',
    role: 'Your Role',
    image: 'your-image-url'
  }
];
```

### 4. Replace Placeholder Images
- Find all URLs like `https://via.placeholder.com/...`
- Replace with your actual image URLs

### 5. Update Footer Info
Edit `src/components/Footer.jsx` (line ~15):
```javascript
<p>Email: your-email@company.com</p>
<p>Phone: (555) 123-4567</p>
<p>Address: Your Address</p>
```

## 🚀 Building for Production

```bash
npm run build
```

This creates a `dist/` folder ready for deployment.

## 📁 File Structure Quick Reference

```
Most Important Files to Edit:
- src/pages/Home.jsx          → Homepage content
- src/pages/Services.jsx      → Services information
- src/pages/Projects.jsx      → Portfolio projects
- src/pages/Contact.jsx       → Contact forms
- src/components/Footer.jsx   → Footer information
- src/App.css                 → Colors and global styles
```

## 🔗 Navigate Pages

All navigation is handled automatically through:
- Header menu (top)
- Internal links (throughout the site)
- React Router (in the background)

## 📸 Image Recommendations

- **Team Members:** 200x250 pixels (portrait)
- **Service Images:** 400x250 pixels
- **Project Images:** 300x200 pixels
- **File Format:** JPG or PNG
- **File Size:** Optimize to < 500KB each

## ⚙️ Common Customizations

| What | Where |
|------|-------|
| Company name | `src/components/Header.jsx` |
| Team members | `src/pages/Home.jsx` |
| Services | `src/pages/Services.jsx` |
| Projects | `src/pages/Projects.jsx` |
| Color scheme | `src/App.css` |
| Footer info | `src/components/Footer.jsx` |
| Contact forms | `src/pages/Contact.jsx` |

## 🎯 Next Steps

1. **Customize Content:** Update all company information
2. **Add Images:** Replace placeholders with real images
3. **Test Forms:** Make sure contact forms work (they'll log to console for now)
4. **Build:** Run `npm run build` when ready
5. **Deploy:** Upload the `dist/` folder to your hosting

## 📚 Full Documentation

See `CUSTOMIZATION.md` for detailed customization instructions.

## ✅ Checklist Before Deployment

- [ ] Company name updated
- [ ] Team members added with photos
- [ ] Services customized
- [ ] Project images added
- [ ] Contact information updated
- [ ] All placeholder images replaced
- [ ] Color scheme matches brand
- [ ] All pages tested and working
- [ ] Forms configured for backend (if needed)
- [ ] Production build created (`npm run build`)

## 💡 Pro Tips

1. **Hot Reload:** Changes save automatically while development server is running
2. **Console Logs:** Contact forms currently log to browser console (press F12)
3. **Mobile Testing:** Resize browser window to test responsiveness
4. **Color Changes:** All colors are in `src/App.css` CSS variables for easy updating
5. **Backup:** Keep a copy of original files before making major changes

## 🆘 Troubleshooting

**Port Already in Use?**
```bash
npm run dev -- --port 3000
```

**Want to Reset?**
Copy original files from git or npm create-vite again.

**Need to Update Dependencies?**
```bash
npm update
```

---

**Start customizing now and have your portfolio live in minutes!**
