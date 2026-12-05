# Here N Home · interactive preview

**[Open the demo in English](https://ibrahimamir22.github.io/here-home-preview/en/)** · **[افتح المعاينة بالعربية](https://ibrahimamir22.github.io/here-home-preview/ar/)** · [Live site: herenhome.com](https://herenhome.com)

Here N Home is a hospitality and rentals platform in Egypt. A guest books a furnished stay, then arranges cleaning, a private chef, home help and furnishing from the same account, in Arabic or English.

This repository is a public, clickable preview of the guest side of the platform. **Every home, price, guest and review in it is invented.** Nothing is booked, charged or sent, there is no backend, and no real customer data is involved. The live platform and its source code are private.

![Home page of the preview](screenshots/home-en.webp)

## What you can try

- **Search for a home** by area, dates and number of guests. Filter by price, bedrooms and type, sort the results, or switch to the map.
- **Open a home**: photos, amenities, an availability calendar, reviews, house rules and a price that updates as you change the dates or guests.
- **Book a stay** in four steps: dates and guests, guest details, payment method, confirmation. The payment step only shows the flow.
- **Add services from the same account**: Here N Clean (priced by home size), Here N Chef (build a menu), Here N Maid (book by the hour) and Here N Furnish (package estimate). Each one gives a live estimate, and all of them check out together from **one cart**.
- **Switch language** at the top. The whole layout turns right-to-left for Arabic, and prices keep Western digits in both languages, as in the live product.

| Search with map | A home | Booking | Arabic on a phone |
|---|---|---|---|
| ![Search results on a map](screenshots/homes-map-en.webp) | ![A home page](screenshots/property-en.webp) | ![The payment step of a booking](screenshots/booking-en.webp) | ![A home page in Arabic on a phone](screenshots/phone-ar-property.webp) |

## How the platform is built

The **live platform** has:

- a **Next.js and React** website in Arabic and English, with right-to-left layout for Arabic;
- a **Django** back end with **Django REST Framework** for the API and **Wagtail** for the site's content pages;
- **PostgreSQL** with **PostGIS** for homes and locations, plus **Redis** and **Celery** for background work such as emails and reminders;
- dashboards for owners, cleaners, chefs and the operations team, which are not part of this preview;
- **Docker** containers behind **Nginx** for hosting.

**This preview** is a separate, stand-alone rebuild of the guest screens in plain HTML, CSS and JavaScript, with no build step. It uses the product's own interface text in both languages, its brand colours and typefaces, and its five service identities. All sample data sits in one file, [`assets/js/data.js`](assets/js/data.js). The map is a drawing, so no map service or API key is loaded. The pages carry a strict Content Security Policy: the browser refuses any connection except to this site's own files and the photo library.

## My role

I built the Here N Home platform: the bilingual website, the back end and API, and the hosting. This preview was made from that work so the product can be shown in public without exposing private code or anyone's data. — Ibrahim Amir

## Credits

- Photos: [Unsplash](https://unsplash.com), under the [Unsplash License](https://unsplash.com/license). They stand in for the homes and do not show real Here N Home properties.
- Typefaces: Inter, Cairo and Fraunces, under the SIL Open Font License. Licence files are in [`assets/fonts`](assets/fonts).
- The Here N Home name and logo marks belong to Here N Home.

The code here is shared so the work can be seen. It is not licensed for reuse.
