# Green Fiber Net

Green Fiber Net is a WordPress theme and companion static landing-page starter for an FTTH internet provider serving Latifabad, Hyderabad, Sindh, Pakistan.

## What's in this repository?

- WordPress theme templates: `front-page.php`, `header.php`, `footer.php`, `page.php`, `single.php`, `index.php`, and `404.php`.
- Theme styling: `style.css`.
- Theme interactions: `assets/js/main.js` (mobile navigation, section reveal, WhatsApp forms, package selection, copy-number and back-to-top).
- Standalone static preview: `index.html`.
- Optional Cloudflare Worker + D1 starter: `worker.js`, `schema.sql`, and `wrangler.toml`.

## Choose the correct hosting

### WordPress theme (recommended for the PHP site)

This repository's PHP templates are a WordPress theme. Install WordPress on PHP-compatible hosting, then upload this repository as a theme folder (or zip the folder and upload it under **Appearance → Themes → Add New → Upload Theme**). Activate **Green Fiber Net** and set it as the site's front page.

**Do not deploy the PHP theme directly to GitHub Pages or Cloudflare Pages static hosting.** Static hosting does not execute PHP. The PHP site needs WordPress and a PHP-capable host.

### Static preview

The root `index.html` is a separate static landing page and can be deployed to GitHub Pages or Cloudflare Pages with the repository root as the output directory. It is not the same site as the WordPress theme and does not run the PHP templates.

### Optional leads API

The Worker is an optional backend starter. Before enabling it:

1. Create a Cloudflare D1 database and run `schema.sql`.
2. Replace the placeholder `database_id` in `wrangler.toml` with the real D1 database ID.
3. Bind the D1 database to the Worker using the binding name `DB`.
4. Restrict CORS to the exact website origin and add rate limiting / spam protection.
5. Configure the frontend API URL only after the Worker health endpoint responds successfully.

The WordPress theme's application and coverage forms open a pre-filled WhatsApp message; they do not submit or store customer details in a database.

## Before launch

- Verify package prices, advertised speeds, installation fees and coverage with the business.
- Add a privacy notice and explain how WhatsApp handles submitted information.
- Test the site on real Android and iPhone screen sizes.
- Confirm that the business phone number, address, map pin and social links are current.
- Add real customer testimonials only with permission.

## Contact

WhatsApp / helpline: **0306-1035806**  
Service area: **Latifabad, Hyderabad, Sindh, Pakistan**
