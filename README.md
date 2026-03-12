# E-Commerce Website

A responsive multi-page e-commerce frontend built with HTML, CSS, and vanilla JavaScript.

This project is designed as a modern storefront UI with a refreshed visual theme, promotional sections, product cards, and supporting pages such as blog, about, and contact.

## Overview

The website is a static frontend project focused on presentation and browsing experience. It does not include a backend, payment flow, or database integration.

## Pages

- `index.html` - landing page with hero section, featured products, banners, and newsletter
- `shop.html` - product listing page
- `sproducts.html` - single product details page
- `blog.html` - blog and editorial content page
- `about.html` - brand/story page
- `contact.html` - contact information and message form

## Features

- Responsive layout for desktop, tablet, and mobile
- Sticky glass-style header and mobile navigation
- Strong visual theme with updated typography and color system
- Product cards with ratings and pricing
- Promotional banners and newsletter section
- Product detail gallery interaction
- Clean multi-page structure using shared assets

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome

## Project Structure

```text
E-Commerse-website-main/
|-- about/
|-- banner/
|-- blog/
|-- img/
|-- logo/
|-- new collection/
|-- people/
|-- products/
|-- about.html
|-- blog.html
|-- contact.html
|-- index.html
|-- script.js
|-- shop.html
|-- sproducts.html
`-- style.css
```

## Run Locally

You can open `index.html` directly in the browser, but using a local server is recommended.

### Option 1: PHP built-in server

```powershell
cd "c:\Users\ckw10\Desktop\frontend projects\E-Commerse-website-main"
C:\xampp\php\php.exe -S 127.0.0.1:8080
```

Then open:

```text
http://127.0.0.1:8080/index.html
```

### Option 2: VS Code Live Server

If you use VS Code, you can run the project with the Live Server extension by opening `index.html`.

## Deploy To GitHub Pages

Because this is a static website, it can be deployed easily with GitHub Pages:

1. Push the project to a GitHub repository.
2. Open the repository on GitHub.
3. Go to `Settings > Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Select your main branch and the root folder.
6. Save and wait for GitHub Pages to publish the site.

## Notes

- This project is frontend-only.
- Product data is currently static and hardcoded in the HTML.
- Cart, authentication, and checkout are not implemented yet.

## Author

Created as a responsive e-commerce website frontend project.
