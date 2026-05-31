# AutoVision

AutoVision is a premium car marketplace landing page built with plain HTML, CSS, and JavaScript. It presents a polished showroom-style experience with a hero section, featured inventory cards, a responsive mobile navigation, smooth scrolling, animated reveals, and a contact form for test-drive inquiries.

## Live Preview

If you publish this project with GitHub Pages or any static hosting provider, add the live URL here:

`[https://your-username.github.io/your-repo-name/](https://github.com/Thushara1020/AutoVision-)`

## Features

- Premium automotive landing page design with a modern editorial layout
- Responsive navigation with a mobile menu toggle
- Hero section with call-to-action buttons and trust badges
- Featured inventory grid with 10 car listings
- Card interaction that shows vehicle details and price
- Contact section with inquiry form and showroom information
- Footer with quick links and contact details
- Smooth scrolling and active section highlighting
- Scroll-based reveal animations for key sections
- Mobile-friendly layout for tablets and phones

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts: Manrope and Space Grotesk
- External image assets from public CDN and stock image sources

## Project Structure

```text
Car Mart/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Getting Started

This is a static website, so you can run it directly in a browser.

### Option 1: Open Locally

1. Download or clone the repository.
2. Open the project folder.
3. Double-click `index.html` or open it in your browser.

### Option 2: Use a Local Server

If you want a better local development experience, use a simple static server.

Example with VS Code Live Server:

1. Install the Live Server extension.
2. Open `index.html`.
3. Click `Go Live`.

Example with `npx serve`:

```bash
npx serve
```

## How It Works

- `index.html` defines the page structure, car cards, contact section, and footer.
- `style.css` controls the visual design, responsiveness, animations, and layout.
- `script.js` adds interactive behavior such as navigation toggling, smooth scrolling, card alerts, form submission handling, and scroll reveal effects.

## Customization

You can easily adapt the page for another dealership or personal project by editing:

- Brand name and logo text in `index.html`
- Car listings, prices, and images in the inventory section
- Contact details in the contact and footer sections
- Colors, spacing, and typography in `style.css`
- Button behavior and form handling in `script.js`

## Deployment

Because this project is fully static, it can be deployed to:

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- Any standard web hosting service

To deploy with GitHub Pages:

1. Push the repository to GitHub.
2. Open the repository settings.
3. Enable GitHub Pages from the main branch.
4. Publish the site and copy the generated URL into the Live Preview section above.

## Browser Support

The project is designed to work in modern browsers that support CSS Grid, Flexbox, `IntersectionObserver`, and `scrollIntoView`.

## Notes

- The inventory images are loaded from external sources, so the site needs internet access to display them.
- The contact form is currently front-end only and shows a confirmation alert instead of sending data to a backend.

## License

No license has been added yet. If you plan to share or reuse the project publicly, add a license that matches your needs.
