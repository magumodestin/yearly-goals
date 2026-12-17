# Yearly Goals

A clean, mobile-friendly web app for setting, tracking and celebrating your goals for the current year. Built with plain HTML, CSS and JavaScript.

## Features

- Add, edit, delete and tick off goals for the current year
- Live progress counter and progress bar
- Celebration card when every goal is achieved
- "Clear achieved goals" button
- History view of goals from previous years
- Light / dark mode (remembers your choice)
- Responsive layout with separate phone and desktop backgrounds
- Login / register with Supabase so your goals sync across devices

## Tech Stack

- HTML5, CSS3, JavaScript (vanilla)
- [Supabase](https://supabase.com/) (Auth + Postgres database)
- localStorage (theme preference)

## Project Structure

```
├── home.html            # Main goals page
├── home.css             # Styles
├── home.js              # App logic
├── login.html           # Login / register page
├── supabaseClient.js    # Supabase connection
├── goals-db.js          # Database functions for goals
├── schema.sql           # Table + security rules for Supabase
└── imgs/
    ├── background.png
    └── background-desktop.png
```

## Getting Started

1. Clone the repo

```
git clone https://github.com/magumodestin/YOUR-REPO-NAME.git
cd YOUR-REPO-NAME
```

2. Create a free project at [supabase.com](https://supabase.com/).
3. In the Supabase SQL Editor, paste and run `schema.sql`.
4. In Project Settings → API, copy your Project URL and anon public key into `supabaseClient.js`.
5. Open `login.html` with Live Server (VS Code) or any local server, register an account, and start adding goals.

## Security

Row Level Security (RLS) is enabled on the `goals` table, so each user can only read and change their own goals. Only the public `anon` key is used in the frontend. Never put your `service_role` key in this project.

## Roadmap

- [ ] Goal categories and deadlines
- [ ] Password reset page
- [ ] Export goals as PDF
- [ ] Deploy to Vercel

## Author

Modestin Magu — [@magumodestin](https://github.com/magumodestin)

## License

MIT
