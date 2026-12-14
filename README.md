# Hasoneh Perfumes

Vercel deploys the main branch. The storefront files in the repository root are the live sources. The build uses only the products and assets folders from the original ZIP for images, fonts and licences. Editing the HTML or JS inside the ZIP will not change the live page.

The catalogue is a preview. Confirm product images, prices and stock with Hasoneh before enabling sales. Retain the product IDs when editing catalogue.js. Each ID links to the corresponding profiles.js entry and products/{id}.webp image. Profiles include original descriptions, note pyramids and links to fragrance sources. Sillage is an impression, not a measurement.

There is no checkout. The enquiry feature opens a draft on the visitor's device. Cookie preferences can be changed in the footer.

For local development extract the assets and products folders alongside index.html and serve the folder using a local HTTP server. Use localhost or HTTPS for the preference cookie.
