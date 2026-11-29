# e-Kutibxona Mini App

Static, responsive Telegram Mini App demo with Uzbek and Russian language
support. Includes Library, School, Book Search, News, Admin Panel, and Support
sections, plus Student/Teacher views. All sample content is local demo data.

The Admin Panel is a visual mock only. This static site does not authenticate
users or enforce permissions; real authorization must be implemented on a
trusted server.

## Local preview

From this directory, run:

```powershell
py -m http.server 4317
```

Open `http://127.0.0.1:4317`.

## Static hosting

The included Vercel and Netlify configuration files publish this directory as
static output. To publish, authenticate with the provider's CLI and run one
command from this directory:

```powershell
vercel --prod
```

Or:

```powershell
netlify deploy --prod --dir .
```

Telegram Mini Apps require a publicly reachable HTTPS address. Hosting and
Telegram bot configuration are not performed by this repository setup.
