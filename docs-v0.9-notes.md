# Travel360 v0.9

Extract the whole ZIP into one folder and open `index.html` in your browser. To edit in VS Code, open the extracted folder so the linked CSS, JavaScript and images stay beside the homepage. No install or API key is required.

For a consistent local browser origin, run `python -m http.server 8000` inside the extracted folder and open http://localhost:8000/. Use the same address on later visits to see your saved records. Browser storage belongs to the address it was created on. The app retains the v0.2 storage keys, so existing records are reused when running at the same browser origin.

Explore Kerala, other Indian destinations and a starter selection of worldwide cities. Use the continent filter or search by city, country or landmark. Where a destination photo is listed, it is included for offline use. International rates are editable INR demo estimates. The app links to each Wikimedia Commons source and license through **Photo credits**. Maps and railway links require internet access.

To try the quote flow, open a destination, choose **Get quotes**, create a request, and submit a response from **Agency portal**. Open **My quotes** to select the response. Agency and admin controls operate on local demo records, with sample prices and no live messaging, bookings or payments.

Use **Countries** to browse 249 countries and territories, with featured guides where available. Open Google Maps for the country, a city or a specific attraction. Directions use the starting city from Explore. Map links require internet access.

## Trip budget

The main budget includes round-trip transport (flights for international
destinations under the India departure assumption), lodging, food, and
local transport. Edit the group airfare using the full outbound and
return price, including taxes and required baggage. The sample fare
does not update with your origin or travel date.

Activities and entry fees, other optional expenses, and the extra fund
appear separately. The extra fund is a percentage of the main budget.

## Destination guides

Select **Explore guide** on any of the 24 featured destinations, either
from Explore or the Countries tab. Each guide covers a first visit,
local foods and culture, activities, and landmark map links. Destination
and verified gallery photos are stored locally with source links.

## New in v0.8

- Mobile-friendly menu: tabs scroll sideways under the logo, buttons are easier to tap.
- Dark mode, with a button in the top bar. It follows your phone setting until you choose.
- Malayalam button for the main screens (menus, search form, planner headings). Generated plans and destination guides stay in English.
- Share on WhatsApp button in the Trip planner.
- Version labels fixed (they showed v0.2).

## Use it on your phone

Opening index.html from a folder only works on the same device. To open it on any phone, upload the whole folder to a free host such as Netlify Drop (app.netlify.com/drop) or GitHub Pages, then open the link and choose Add to Home screen. Saved trips stay on the device and browser where you saved them.

## New in v0.9 — photo galleries

- Explore and country destination cards show swipeable local photo carousels when multiple photos are available.
- View all photos opens a larger gallery, with food examples separated from places.
- Load more photos online requests additional freely licensed images from Wikipedia and Wikimedia Commons. Internet is required; availability and relevance vary. Check the linked source and license before reuse.
- All original assets and local storage keys are retained. Some destinations have only one offline photo.
