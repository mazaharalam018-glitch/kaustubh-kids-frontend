# Kaustubh Kids – Premium React Frontend

A component-based preschool website built with React, Vite, React Router and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Project structure

- `src/components/` – reusable UI components including navigation, forms and programme cards
- `src/pages/` – separate page components for Home, About, Academics, Facilities, Activities, Admission, Fees, Donation, Contact and more
- `src/data/` – editable school content and programme data
- `src/styles/index.css` – global styles and responsive page styling
- `public/` – school image assets

## Curriculum section update

The Home page curriculum cards now use large photographic headers, age labels, stage numbers, concise programme descriptions and individual enquiry links. The dedicated Academics page remains a separate page with programme detail, learning approach and daily routine sections.

## Notes

- Programme and gallery photos use Unsplash image URLs and therefore require an internet connection.
- The school campus hero uses the supplied local asset `public/kaustubh-school-building.png`.
- Enquiry, donation and fee forms currently provide frontend interactions only. Connect them to a secure backend and payment provider before accepting real submissions or payments.
- npm dependency installation could not complete in the current build environment, so a production build has not been verified here.
