# Developer Portfolio

A mobile-first, dark/light themed portfolio built with plain HTML, CSS (Grid + Flexbox) and vanilla JavaScript. No build step required.

## Structure

```
portfolio/
├── index.html      # Semantic markup: Header, Hero, About, Skills, Projects, Resume, Contact
├── style.css       # Design tokens, themes, responsive layout
├── script.js       # Theme toggle, hamburger menu, project modal, scroll effects
├── assets/
│   └── resume.pdf  # Add your resume here (the Download button links to it)
└── README.md
```

## Customise

1. Replace "Your Name", emails and links in `index.html`.
2. Edit the `PROJECTS` array at the top of `script.js` to change project cards and modal content.
3. Set `CONTACT_EMAIL` in `script.js`.
4. Put your resume at `assets/resume.pdf`.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy (pick one)

### GitHub Pages
1. Create a repo and push these files to the `main` branch.
2. Repo **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main` / `(root)`.
3. Your site goes live at `https://<username>.github.io/<repo>/`.

### Vercel
1. Push the repo to GitHub.
2. Go to vercel.com → **Add New → Project** → import the repo.
3. Framework preset: **Other**. No build command. Click **Deploy**.
   (Or with the CLI: `npm i -g vercel && vercel --prod`.)

### Netlify
1. Push the repo to GitHub.
2. Go to app.netlify.com → **Add new site → Import an existing project**.
3. Leave build command empty, publish directory `.`, then **Deploy**.
   (Or drag-and-drop the folder onto app.netlify.com/drop.)
