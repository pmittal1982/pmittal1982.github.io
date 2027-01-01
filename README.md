# cortextek.ai website

Static website for Cortex, hosted on GitHub Pages. Plain HTML, CSS and one small script. There is nothing to install or build.

## 1. Put the files on GitHub

1. On GitHub, create a repository, for example `cortextek-website`. Make it **Public** (GitHub Pages on a private repository needs a paid plan). Do not add a README.
2. Unzip the download and open the `cortextek-website` folder.
3. On the repository page, choose **uploading an existing file**. Drag in everything **inside** the folder, including the `assets` folder. `index.html` must sit at the top level of the repository.
4. Select **Commit changes**.

Or from a terminal, inside the folder:

```bash
git init -b main
git add .
git commit -m "Launch cortextek.ai website"
git remote add origin https://github.com/YOUR-USERNAME/cortextek-website.git
git push -u origin main
```

## 2. Turn on GitHub Pages

1. Open **Settings > Pages** in the repository.
2. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main** and the folder to **/ (root)**. Save.
3. Under **Custom domain**, check that it shows `cortextek.ai`. If it is empty, type it and save. Do this before changing DNS.

Recommended: verify the domain first in your GitHub account under **Settings > Pages > Add a domain**. This stops anyone else using it on GitHub Pages.

## 3. Point the domain at GitHub

At the company where you bought `cortextek.ai`, open DNS settings and add:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | YOUR-USERNAME.github.io |

- Remove any existing **A**, **AAAA** or parking record for `@`, and any existing record for `www`.
- **Do not touch MX or TXT records.** They run hello@cortextek.ai.
- Use your GitHub username (or organisation) in the CNAME value, without the repository name.

DNS can take up to 24 hours. Once GitHub shows the DNS check as successful, tick **Enforce HTTPS** in Settings > Pages. That option can also take up to 24 hours to appear.

## 4. Activate the contact form (once)

The form is sent to hello@cortextek.ai by [FormSubmit](https://formsubmit.co). It needs one activation:

1. When https://cortextek.ai is live, open https://cortextek.ai/company.html#contact and send a test.
2. Open the activation email in hello@cortextek.ai (check spam) and confirm it. The website may say the test was not sent; that is expected before activation.
3. Send a second test and check that it arrives.

Until this is done, enquiries will not reach you. Test on the live domain, not on a file opened from your computer.

**Hide the address (optional).** FormSubmit gives you a random code that can replace the email address. Put it in the two places that contain `formsubmit.co`: the `<form>` in `company.html` and `ENDPOINT` in `assets/js/contact.js`.

If sending ever fails, visitors keep what they typed and get a link that opens the same message in their email app.

## 5. Before you announce it

- [ ] `privacy.html` is a draft. Have it reviewed, and add your registered company name.
- [ ] Confirm the founder figures and the Walmart and Ajio mentions in `company.html` and `index.html` are cleared for publishing.
- [ ] Add `https://cortextek.ai/sitemap.xml` in Google Search Console.

## Editing

| File | What it is |
|---|---|
| `index.html` | Home |
| `platform.html` | Platform |
| `use-cases.html` | Use cases |
| `company.html` | Company, founders, pilot, questions, contact form |
| `privacy.html` | Privacy policy |
| `thanks.html` | Shown after sending if the visitor has JavaScript off |
| `404.html` | Page not found |
| `assets/css/style.css` | All styles. Colours, text sizes and corners are at the top |
| `assets/js/contact.js` | Contact form sending |
| `assets/img/` | Founder photos, icon, link-preview image |
| `assets/fonts/` | Inter font and its licence |
| `CNAME` | Tells GitHub the domain. Keep it |
| `sitemap.xml`, `robots.txt` | For search engines |

- The header and footer are repeated in every `.html` file, so change them in all seven.
- Commit to `main` and the site updates within a few minutes.
- To preview locally, run `python3 -m http.server` in this folder and open http://localhost:8000.
- The font file holds only the characters the site needs: English and Western European letters, ₹, arrows and ticks. Other scripts fall back to the system font.
