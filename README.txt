Ceylon Wave - surf camp website (static, no build step)

PAGES
  index.html     Home (overview, reviews, FAQ, booking form)
  camp.html      The Camp (story, coaching, a day at camp, food, facilities, team)
  week.html      Your Week (day-by-day tabs, progress path, packing checklist)
  packages.html  Packages (cards, package-finder quiz, comparison, add-ons, terms)
  rooms.html     Rooms (room cards, in every room, distances, house info)
  spots.html     Surf Spots (coast map, spot guide, season chart, etiquette)

SHARED FILES
  css/site.css   Base styles, layout, animations (all pages)
  css/pages.css  Components for the inner pages (all pages)
  js/site.js     Loader, page transitions, scroll animations, tabs, quiz,
                 checklist, map pins, WhatsApp booking form
  images/        Photos

The header and footer are repeated in each page. If you change the menu or
footer, change it in all six .html files.

TO FINISH
- Replace every [BRACKETED] placeholder (prices, distances, times, team,
  reviews, policies, contacts).
- Set your WhatsApp number at the top of js/site.js:
    const WHATSAPP_NUMBER = "94771234567";   (digits only, with country code)
- Check the facilities (camp.html), room details (rooms.html) and surf spots
  (spots.html) match your camp, and edit anything that doesn't.
- Swap the room illustrations for real room photos when you have them.
- Photos are from Wikimedia Commons. CC BY / CC BY-SA photos must keep the
  credit line in the footer; remove a credit only when you replace that photo.

TO PREVIEW
  npm start   (from the folder above), then open the address it prints.
Fonts load from Google Fonts (Marcellus, Jost).
