# My 2027 Goals

A simple, clean goals tracker for 2027. Built with HTML, CSS and JavaScript only — no frameworks, no backend.

Add your goals for the year, tick them off when you achieve them, and get a celebration when you finish them all.

## Features

- Add goals for 2027
- Checkbox to mark goals as achieved
- Edit goals with pen icon (fix typos / spelling)
- Delete goals with trash icon
- Progress bar — shows `X / Y achieved`
- Celebration banner with trophy when all goals are achieved
- Dark / Light mode toggle (Moon / Sun SVG icons)
- Teal blue buttons `#008080`
- SVG icons only — no emojis
- Responsive — adapts to phone, tablet and desktop, no side scrolling
- Saves automatically with `localStorage`

## Tech Used

- HTML
- CSS
- JavaScript
- localStorage for saving goals and theme

## How To Use

1. Download or clone this repo
2. Open `index.html` in your browser (phone or PC)
3. Type a goal in the box and tap **Add**
4. Tap the **checkbox** when you achieve a goal
5. Tap the **pen** to edit a goal
6. Tap the **trash** to delete a goal
7. Tap the **Moon / Sun** button top-right to switch Dark / Light mode

Your goals and theme are saved on your device, even if you close the page.

## How It Works

- Goals are stored in `localStorage` under the key `goals2027`
- Theme is stored in `localStorage` under the key `theme2027`
- No internet or server needed — everything runs in your browser

## File Structure
