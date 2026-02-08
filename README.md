# 📚 Novel Nest - Book Discovery App

A beautiful, modern frontend web application for discovering and exploring novels. **Novel Nest** is a minimal book discovery app focused on clarity, thoughtful typography, and delightful browsing experience.

---

## ✨ Key Features

### 🏠 **Home Page**
- Stunning hero section with call-to-action buttons
- Featured books showcase
- Quick navigation to explore collection
- Modern gradient backgrounds and animations

### 📖 **Books Catalog**
- Browse complete collection of books with book cards
- Display book covers, titles, authors, genres, and ratings
- Responsive grid layout that adapts to all screen sizes
- Click to view detailed book information
- Beautiful card hover effects with smooth animations

### 📕 **Book Details Page**
- Dynamic book details loading via URL parameters (book.html?id=1)
- High-quality book cover with genre badge overlay
- Complete book information with title, author, ratings, and stats
- Full book description with justified text formatting
- Reader's Pick section with review quotes
- "You May Also Like" section with related books recommendations
- Call-to-action buttons (Buy Now, Read Sample)
- Fully responsive layout for all devices

### ℹ️ **About Page**
- Beautiful hero section with book collection image
- "Our Approach" section highlighting core values
- Team member profiles with avatars
- Responsive design optimized for all screen sizes

### 🎨 **Design & UX**
- Elegant lavender color theme with gradient accents
- Custom CSS variables for consistent theming
- Smooth hover effects and transitions
- Professional typography with fluid scaling
- Beautiful shadows and depth effects
- Fully accessible with semantic HTML

### 📱 **Responsive Design**
- Desktop (1100px+): Full 2-column layouts with hover animations
- Tablet (640px - 880px): Optimized single column layouts
- Mobile (360px - 640px): Touch-friendly interface with full-width elements
- Extra small screens: Proper scaling and readability

---

## 🛠️ Technologies Used

- **HTML5** – Semantic, accessible markup
- **CSS3**
  - CSS Grid (book cards, stats, related items)
  - Flexbox (layouts, alignment)
  - CSS Variables (theming system)
  - Gradients and animations
  - Responsive Media Queries
  - Modern features (aspect-ratio, clamp(), object-fit)
- **SASS/SCSS** – Organized, modular styling
  - Variables for colors, spacing, typography
  - Mixins for reusable patterns
  - Responsive breakpoints
- **JavaScript (ES6)** – Interactivity and dynamic content
  - DOM manipulation
  - URL parameter handling
  - Dynamic HTML generation with template literals
  - Event listeners and handlers

---

## 📂 Project Structure

```
Book-App/
│
├── index.html              # Home page
├── books.html              # Books catalog listing
├── book.html               # Individual book details page
├── about.html              # About page with team info
├── README.md               # Project documentation
│
├── css/
│   ├── main.css            # Primary stylesheet with variables, components
│   ├── layout.css          # Layout-specific styles
│   └── responsive.css      # Responsive design rules
│
├── scss/
│   ├── _variables.scss     # Color, spacing, typography variables
│   ├── _mixins.scss        # Reusable mixins
│   ├── _base.scss          # Base element styles
│   ├── _layout.scss        # Layout component styles
│   ├── _components.scss    # Component-specific styles
│   └── main.scss           # Main SCSS file
│
├── js/
│   ├── main.js             # Core JavaScript (navigation, menu, search)
│   ├── books-data.js       # Book database and helper functions
│   └── form-validation.js  # Form validation utilities
│
├── images/
│   ├── optimized/          # Optimized images for web
│   │   ├── books.jpg
│   │   ├── Echoes of silence.jpg
│   │   ├── lost in pages.jpg
│   │   ├── the final chapter.jpg
│   │   ├── whispers in rain.jpg
│   │   ├── a new dawn.jpg
│   │   └── threads of fate.jpg
│   └── original/           # Original high-resolution images
│
└── .gitignore              # Git ignore file
```


---

## 🚀 How to Run the Project

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/novels-book-app.git


Open the project folder.

Open index.html in your browser.

No backend or server setup is required.
