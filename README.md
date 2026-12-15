# Bharat Darshan Yatra

**Tagline:** *Discover India's Divine Soul*  
**Developer Name:** Mohd. Akram  
**Organization:** KeyCode Technology Pvt. Ltd.  
**Technology:** React.js, Vite, React Router DOM, JavaScript (ES6+), CSS3, Lucide React  
**Live Demo:** https://bharat-darshan-yatra.vercel.app/  
**GitHub Repository:** https://github.com/mr-akram07/bharat-darshan-yatra

---

## Project Overview

**Bharat Darshan Yatra** is a responsive, static pilgrimage and heritage travel web application built with React.js and Vite. Designed with a warm Indian editorial aesthetic—featuring Deep Maroon, Saffron, Warm Cream, and Gold accents paired with *Playfair Display* and *Poppins* typography—the platform showcases sacred yatra circuits, cultural heritage tours, temple darshan references, interactive galleries, and client-side enquiry workflows.

> **Demo Disclaimer:** All pricing, departure schedules, promotional offers, testimonials, team profiles, and contact details are illustrative demonstration data. No backend server or payment gateway is connected.

---

## Key Features

- **11 Complete Routes + Custom 404 Page** powered by React Router DOM
- **Full-Width Hero Destination Carousel** with smooth crossfade transitions, destination badges, auto-play pause on hover, and slide controls
- **Compact Sticky Navbar with Packages Dropdown** providing 1-click access to all 6 yatra circuits on desktop and mobile
- **Dynamic Package Details (`/package/:id`)** with expandable day-wise itineraries, hotel/transport details, price breakdowns, related packages, and a sticky enquiry card
- **Interactive Search, Filtering & Sorting** on Home Hero, Yatra Packages, Group Departures, and Gallery
- **Editorial Heritage Tours** with interactive multi-photo switchers and Lightbox zoom
- **Temple & Darshan Directory** covering 6 major shrines with official authority portal links
- **Yatri Safety Guide & 12 Interactive FAQs** via React-state accordion
- **33-Image Filterable Gallery** with full-screen keyboard-accessible Lightbox (`Esc`, `ArrowLeft`, `ArrowRight`, backdrop click)
- **Promotional Offers** with a live `useEffect` countdown timer and one-click Clipboard coupon copy
- **Client-Side Enquiry Forms** with required field, email, date, and 10-digit Indian mobile number validation

---

## Application Routes

| Route | Page | Description |
| :--- | :--- | :--- |
| `/` | Home | Hero search, featured packages, popular temples, upcoming departures, testimonials, CTA |
| `/yatra-packages` | Yatra Packages | All 6 pilgrimage packages with search, category/duration filters, and price/duration sorting |
| `/heritage-tours` | Heritage Tours | 4 editorial cultural circuits with interactive photo switchers & indicative entry fee notes |
| `/departures` | Group Departures | Responsive departure table/cards with month & yatra type filters and prefilled enquiries |
| `/package/:id` | Package Detail | Dynamic route loading full package data, itinerary, inclusions, and sticky enquiry form |
| `/temple-info` | Temple & Darshan Info | Expandable details for 6 revered temples with official portal links |
| `/yatri-guide` | Yatri Guide | 9 travel & safety sections plus 12 interactive FAQ accordions |
| `/gallery` | Gallery | 33 categorized photographs with interactive filter tabs and Lightbox modal |
| `/offers` | Offers | 3 promotional demo offers with coupon copy and live countdown timer |
| `/about` | About Us & Testimonials | Brand story, mission/vision/values, illustrative team profiles, and 6 testimonials |
| `/contact` | Booking Enquiry & Contact | Validated booking enquiry form with prefill support and placeholder office details |
| `*` | 404 Not Found | Custom fallback page for unknown routes |

---

## Technology Stack

- **Frontend Library:** React.js (Functional Components & Hooks: `useState`, `useEffect`, `useMemo`)
- **Build Tool:** Vite
- **Routing:** React Router DOM (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `useParams`, `useSearchParams`, `useNavigate`)
- **Styling:** Custom CSS3 Design System (CSS Variables, Flexbox, CSS Grid, Responsive Media Queries)
- **Icons:** Lucide React
- **Fonts:** Google Fonts (*Playfair Display* & *Poppins*)

---

## Folder Structure

```text
├── public/
│   ├── _redirects
│   ├── fallback-avatar.svg
│   ├── fallback-destination.svg
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Breadcrumb.jsx
│   │   ├── DepartureTable.jsx
│   │   ├── EnquiryForm.jsx
│   │   ├── FAQAccordion.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Itinerary.jsx
│   │   ├── Lightbox.jsx
│   │   ├── Navbar.jsx
│   │   ├── OfferCountdown.jsx
│   │   ├── PackageCard.jsx
│   │   ├── SafeImage.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SearchFilter.jsx
│   │   ├── SectionHeading.jsx
│   │   └── TestimonialCard.jsx
│   ├── data/
│   │   ├── departures.js
│   │   ├── faqs.js
│   │   ├── gallery.js
│   │   ├── heritageTours.js
│   │   ├── packages.js
│   │   ├── temples.js
│   │   └── testimonials.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Departures.jsx
│   │   ├── Gallery.jsx
│   │   ├── HeritageTours.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── Offers.jsx
│   │   ├── PackageDetail.jsx
│   │   ├── TempleInfo.jsx
│   │   ├── YatraPackages.jsx
│   │   └── YatriGuide.jsx
│   ├── utils/
│   │   └── usePageMeta.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
└── README.md
```

---

## Environment Setup (Web3Forms)

Both the Package/Heritage booking enquiry forms (`/package/:id`, `/heritage-tours/:id`) and the Contact form (`/contact`) submit enquiries via [Web3Forms](https://web3forms.com/).

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Replace `YOUR_WEB3FORMS_ACCESS_KEY` in `.env` with your Web3Forms access key (`VITE_WEB3FORMS_ACCESS_KEY`).
3. When deploying to Vercel or Netlify, add `VITE_WEB3FORMS_ACCESS_KEY` in **Project Settings → Environment Variables** and redeploy.

---

## Installation & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm start
# (or: npm run dev)

# 3. Create optimized production build
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Deployment Instructions

### Vercel
1. Push this repository to GitHub.
2. Import the project in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. Add a `vercel.json` rewrite (`/* -> /index.html`) if deploying SPA sub-routes directly.

### Netlify
1. Connect the GitHub repository in Netlify (`Build Command: npm run build`, `Publish Directory: dist`).
2. Add a `_redirects` rule (`/* /index.html 200`) for client-side React Router support.

---

## Screenshots

### Home Page (Desktop & Mobile)
![Home Page Desktop](screenshots/home-desktop.png)
![Home Page Mobile](screenshots/home-mobile.PNG)

### Yatra Packages (Filters & Cards)
![Yatra Packages](screenshots/Yatra-packages.png)

### Gallery & Offers
![Gallery Page](screenshots/Gallery.png)
![Offers Page](screenshots/Offers.png)

### Booking Enquiry Form (Desktop & Mobile)
![Enquiry Form Desktop](screenshots/Enquiry%20Form.png)
![Enquiry Form Mobile](screenshots/Enquiry-mobile.png)
