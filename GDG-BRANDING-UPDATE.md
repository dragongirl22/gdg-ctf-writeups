# GDG branding update

This frontend update aligns the CTF write-ups site with the supplied GDG on Campus main-site source.

## Included
- Official GDG mark and theme logo assets copied from the main repository.
- GDG-style dark default palette with Google blue, red, yellow and green accents.
- Dotted grid, soft brand glows, gradient headline and animated topic ribbon on the homepage.
- Header lockup identifying the site as the GDG on Campus CTF Write-ups project.
- Updated footer copy and branded write-up cards.
- Light mode remains available through the theme toggle.

## Deployment note
The CTF site's own public Render URL was not present in the supplied main-site references. `src/config/site.ts` still has the starter theme's `siteUrl`; replace it with the CTF site's actual deployed URL before publishing so canonical and social URLs point to the right host. The main GDG site URL is https://gdg-9lff.onrender.com and is not used as the CTF canonical URL.

## Build note
This archive was edited from the uploaded project source. A production build was not run in the editing environment because it has Node.js 22.16.0, while the project requires Node.js 22.23.4 or newer.
