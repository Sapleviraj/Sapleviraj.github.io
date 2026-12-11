# Saple Viraj — Architecture Portfolio

Personal portfolio website for Saple Viraj, architect and computational designer. Built with vanilla HTML, CSS, and JavaScript. Hosted on GitHub Pages at [sapleviraj.github.io](https://sapleviraj.github.io/).

## Structure

```
.
├── index.html              # Homepage (magazine-style)
├── about.html              # Full biography, writing, speaking
├── cv.html                 # Curriculum vitae with PDF download
├── work.html               # All projects with status filters
├── assets/
│   ├── css/
│   │   └── main.css        # All styles (CSS custom properties, responsive)
│   ├── js/
│   │   └── main.js         # Vanilla JS (filters, lazy load, smooth scroll)
│   └── cv/
│       └── Saple_Viraj_CV.pdf  # Downloadable CV (add your PDF)
├── images/                 # Project hero images (add your images)
│   ├── community-center/
│   ├── housing-complex/
│   ├── residential-retrofit/
│   ├── cultural-pavilion/
│   ├── office-tower/
│   └── algorithmic-facade/
└── projects/               # Individual project detail pages
    ├── community-center.html
    ├── housing-complex.html
    ├── residential-retrofit.html
    ├── cultural-pavilion.html
    ├── office-tower.html
    └── algorithmic-facade.html
```

## Features

- **Hybrid architecture**: Magazine-style homepage + individual project detail pages
- **Status-based filtering**: Projects organized by Built, Competition, Concept, In Construction
- **Project detail pages**: Full case studies with galleries, metrics, tools, awards
- **Responsive design**: Mobile-first, works on all screen sizes
- **Dark mode support**: Automatic via `prefers-color-scheme`
- **Performance**: No frameworks, minimal JS, lazy-loaded images, prefetch on hover
- **Accessibility**: Semantic HTML, focus states, ARIA labels, reduced motion support

## Customization

### Colors & Typography
Edit CSS custom properties in `assets/css/main.css`:
```css
:root {
  --paper: #e3e5e4;      /* Background */
  --panel: #f1f2f1;      /* Card backgrounds */
  --ink: #1d2226;        /* Primary text */
  --muted: #5b666d;      /* Secondary text */
  --line: #aeb6ba;       /* Borders, dividers */
  --accent: #0f6b5c;     /* Primary accent (teal) */
  --font-display: "Archivo", ...;
  --font-mono: "Space Mono", ...;
}
```

### Projects
1. Add project images to `images/[project-slug]/`
2. Create project detail page in `projects/[project-slug].html` (use existing as template)
3. Add project tile to `index.html` (featured) and `work.html` (full archive)
4. Update status filters in `work.html` and `assets/js/main.js`

### Content
- Update biography in `about.html`
- Update CV in `cv.html` and replace `assets/cv/Saple_Viraj_CV.pdf`
- Update contact info in `index.html` and `cv.html`
- Configure newsletter form action in `index.html` (currently Buttondown)

## Development

No build step required. Open `index.html` directly in a browser, or serve locally:

```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .

# PHP
php -S localhost:8000
```

## Deployment

Push to `main` branch of `sapleviraj.github.io` repository. GitHub Pages auto-deploys.

**Settings**: Source → Deploy from branch → `main` → `/ (root)`

## License

MIT License — feel free to use as a template for your own portfolio.

## Credits

- Fonts: [Archivo](https://fonts.google.com/specimen/Archivo), [Space Mono](https://fonts.google.com/specimen/Space+Mono) via Google Fonts
- Icons: Inline SVG / Unicode
- Inspired by architecture portfolio best practices