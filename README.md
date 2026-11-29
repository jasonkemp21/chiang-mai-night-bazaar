# Chiang Mai Night Bazaar: website concept

A concept redesign for Chiang Mai Night Bazaar, 215 W North Ave, Chicago. Built by Jason Kemp as a pitch. It is not the restaurant's live site. Nothing here books a table, takes an order or charges a card.

The concept does three things the current site does not:

1. Shows the whole menu on the site, in sections, with search and a heat guide.
2. Lets a guest pick party size and date, then opens Resy with both filled in. Parties of 12 or more become a group request.
3. Gives groups and catering a real inquiry form.

Resy stays for reservations. Toast stays for ordering and gift cards.

## Folder map

```
index.html        All pages in one file. Each page is a <section data-page="...">.
css/site.css      All styles. Colors and fonts are tokens at the top.
js/site.js        Business details, hours, menu data, router, forms, demo inbox.
img/              Photos (webp) and three "before" screenshots used in the concept panel.
README.md         This file.
```

No build step. No framework. Open `index.html` in a browser or serve the folder.

Pages use hash routes so there are no server rewrites: `#/`, `#/menu`, `#/reserve`, `#/groups`, `#/story`, `#/visit`, and the hidden staff inbox at `#/admin`.

## How to edit

Everything a non-developer would change is at the top of `js/site.js`.

- **Links** (Resy, Toast ordering, Toast gift cards, directions): the `BIZ.links` block. Any link in the HTML marked `data-link="order"` and so on picks these up.
- **Hours**: the `HOURS` block. `0` is Sunday. Each day is a list of `['open', 'close']` pairs in 24 hour time. The hours tables and the "Open now" line are worked out from this.
- **Menu**: the `MENU` block. Each section has a `title` and `items`. Each item has a `name`, an optional `desc`, and a `price`. Set `price` to a number to show it or `null` to hide it.
- **Heat guide**: the `HEAT` block.
- **Large party cutoff**: `BIZ.largePartyFrom` (12).
- **Phone, address, email, social links**: these are written in `index.html`. Search for `754-0119`, `215 W North`, `cnxnightbazaar` and `chiangmai_nightbazaar`.

## Where the facts came from (checked November 17, 2026)

- Address, phone, email, hours, tagline, story copy, the four lead dishes, heat levels, group and catering descriptions: chiangmaichicago.com.
- Address, phone and hours cross-checked on Google Maps, Bing Maps, Resy and Toast.
- Reservation link and its `?date=&seats=` format: Resy.
- Ordering and gift card links: the restaurant's own site, pointing to Toast.
- Dish names and descriptions: the restaurant's online ordering menu as listed on DoorDash, with a few items seen on Toast.
- Online ordering closing 30 minutes before the dining room: Toast's posted ordering hours.

## Confirm with the owner before launch

- **Prices.** Only eight prices are shown: the ones seen on the restaurant's Toast menu (Lanna Combo 28, Sai Oua 18, Larb Muang 18, Nam Prik Noom 16, Nam Prik Ong 16, Ka Prow Sam Chan Tod 18, Ka Prow Nuer Toon 21, Sam Chan Kua Prik Kluea 18). Khao Soi Kai showed 21 in one Toast snapshot and 22 in another, so it is left blank. Fill in every `price: null` from the current menu.
- **Full dine-in menu.** The list here is the online ordering menu. The dine-in menu may have more.
- **Larb Muang.** The ordering listing calls it "Larb Nuer" but describes ground pork. Confirm the protein.
- **Pumpkin Custard.** Listed without a description. Add one.
- **Inquiry inbox.** Which email should group and catering requests go to.
- **Photos.** See the list below.

## Photo replacement list

Every photo in `img/` was taken from the restaurant's own public website for this preview. Replace each one with an owner-supplied photo before launch, or get the owner's written okay to keep using it.

| File | Shows | Status |
| --- | --- | --- |
| `img/dining-room-open-sign.webp` | Dining room with the lit Open sign | replace with owner-supplied photo before launch |
| `img/dining-room-reserved.webp` | Dining room with a Reserved sign | replace with owner-supplied photo before launch |
| `img/lanterns.webp` | Paper lanterns under the red ceiling | replace with owner-supplied photo before launch |
| `img/khao-soi.webp` | Khao soi in a brass bowl | replace with owner-supplied photo before launch |
| `img/lanna-combo.webp` | Lanna Combo platter | replace with owner-supplied photo before launch |
| `img/lanna-platter-overhead.webp` | Platter, overhead | replace with owner-supplied photo before launch |
| `img/sai-oua.webp` | Sai oua on a banana leaf | replace with owner-supplied photo before launch |
| `img/goong-tod-kluer.webp` | Fried shrimp | replace with owner-supplied photo before launch |

These three are screenshots of the current site, used only inside the "About this concept" panel. Delete them at launch along with the panel.

- `img/before-home-mobile.webp`
- `img/before-menu-mobile.webp`
- `img/before-events-desktop.webp`

The restaurant's logo file is not used. The name is set in type.

## The demo forms and the staff inbox

The group request on the Reserve page and the form on the Groups and catering page save to the visitor's own browser (`localStorage`). They show up at `#/admin`, which is labeled as a demo inbox. Nothing is sent anywhere.

For production, replace this with a real backend: a database table for requests, an email to the restaurant on each new request, and a staff login in front of the inbox. Jason has used Supabase (database plus auth) for this on earlier sites.

## Put it on GitHub Pages

```
cd chiang-mai-night-bazaar
git init -b main
touch .nojekyll
git add .
git commit -m "Chiang Mai Night Bazaar concept"
gh repo create jasonkemp21/chiang-mai-night-bazaar --public --source=. --push
```

Then turn on Pages: on GitHub open the repo, go to Settings, then Pages, set Source to "Deploy from a branch", pick `main` and `/ (root)`, and save. Or from the terminal:

```
gh api -X POST repos/jasonkemp21/chiang-mai-night-bazaar/pages -f "source[branch]=main" -f "source[path]=/"
```

The site appears at `https://jasonkemp21.github.io/chiang-mai-night-bazaar/` after a minute or two. The empty `.nojekyll` file tells GitHub to serve the files as they are. All paths are relative, so it works from that project URL.

## Launch checklist

- [ ] Owner has approved the content, prices and photos.
- [ ] Remove the concept strip, the "About this concept" panel and the three before screenshots.
- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from `index.html`.
- [ ] Change the `<title>` and meta description to the restaurant's own.
- [ ] Add `Restaurant` (LocalBusiness) schema with name, address, phone, hours, menu link and reservation link.
- [ ] Swap the demo forms for a real backend and put the staff inbox behind a login.
- [ ] Add a favicon and a share image.
- [ ] Point chiangmaichicago.com at the new host and check that the Resy, Toast and directions links still open.
- [ ] Update the website and menu links on the Google Business Profile, Resy and Toast listings.
- [ ] Test on a phone: call, reserve, order, directions.
