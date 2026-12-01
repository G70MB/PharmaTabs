# PharmaTabs
Free, static website (no server, no paid services). Open `index.html` locally, or host on GitHub Pages.

## Folder
index.html · css/style.css · js/app.js · assets/favicon.svg

## Put it on GitHub Pages
1. Create a repo, upload this whole folder's contents (keep the structure).
2. Repo → Settings → Pages → Deploy from branch → `main` / root → Save.
3. Open `https://<your-username>.github.io/<repo>/`.

## Notes
- Data is saved in the browser (localStorage). Use the ⋯ menu to export/import a JSON backup.
- Admin password is stored only as a SHA-256 hash in `js/app.js` (`PH`). To change it:
  `printf 'NEWPASSWORD' | sha256sum` and paste the result into `PH`.
  This is client-side protection only – it stops casual edits, not a determined developer.
- "Send" opens the device's Email / SMS / WhatsApp app with the message prefilled (free, no API).
