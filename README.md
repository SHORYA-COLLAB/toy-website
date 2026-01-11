# Aurora Apparel — Toy Website

This repository contains a simple static website for a fictional clothing brand called "Aurora Apparel". It's a minimal responsive landing page with a hero, featured products, about section, and a contact/newsletter form.

How to run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/SHORYA-COLLAB/toy-website.git
   cd toy-website
   ```

2. Open `index.html` in your browser or serve with a static server (recommended):

   - Using VS Code Live Server extension: right-click `index.html` -> "Open with Live Server"
   - Using Python 3's http.server:

     ```bash
     python -m http.server 8000
     # then open http://localhost:8000
     ```

Deployment

- This is a static site — you can deploy on GitHub Pages, Netlify, or Vercel.

Customizing

- Replace images in the HTML with your own assets (folder: `assets/`)
- Update colors and typography in `assets/styles.css`

Notes

- This is a demo starter template. The contact/newsletter form is non-functional and uses an alert for demonstration.
