# SS İnşaat — website

Static website for SS İnşaat (Azerbaijani, English, Russian; light and dark mode).
No build step: it is plain HTML, CSS and JavaScript.

## Files

- `index.html`: the page and its styles
- `js/app.js`: all content, translations and animations
- `js/preact.module.js`, `js/htm.module.js`: small libraries the page uses (no install needed)
- `images/logo.png`, `images/team.jpg`: logo and team photo

## Deploy to Vercel

1. Upload this folder to a new GitHub repository.
2. On vercel.com, choose **Add New → Project** and import the repository.
3. Set **Framework Preset** to **Other**. Leave the build command and output directory empty.
4. Click **Deploy**. Every push to GitHub then updates the site automatically.

To connect a domain: open the project on Vercel, go to **Settings → Domains** and add it.

## Edit the content

All texts are in `js/app.js`, in the `L10N` object (`az`, `en`, `ru`). Search for these and replace them before going live:

- `[Ofis ünvanı]`, `[Telefon nömrəsi]`, `[E-poçt ünvanı]`, `[Həftə içi, saat]` (and the same in `en` and `ru`)
- `[__]` in the team stats, `[müddət]` in the warranty line, and the certificate placeholders
- `994000000000` (WhatsApp number)
- The project cards (`[Layihə adı]`, `[Şəhər] · [İl]`)

## Contact form

The form currently shows a thank-you message but does not send the message anywhere.
To receive messages by email, connect a form service such as Formspree and send the form data in the `submit` handler in `js/app.js`.

## Preview locally

Open a terminal in this folder and run `python3 -m http.server 8000`, then open http://localhost:8000.
Opening `index.html` directly from disk will not work, because browsers block JavaScript modules on `file://`.
