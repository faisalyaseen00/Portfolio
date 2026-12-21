<img src="public/og.png" width="100%" alt="">

# Portfolio

Source for [faisalyaseen00.github.io/Portfolio](https://faisalyaseen00.github.io/Portfolio/), a one-page portfolio built with Astro and Tailwind CSS.

## Run it

Needs Node 22.12 or newer.

```bash
npm install
npm run dev      # http://localhost:4321/Portfolio/
npm run check    # type check
npm run build    # static site in dist/
```

## Edit content: the admin panel

Everything on the site can be changed from the admin panel at **`/Portfolio/admin/`**: profile photo, name, intro, projects, experience, education, services, process steps, tools, CVs and the "Also built" list. You never need to touch code.

**Set the admin password first.** Run `npm run admin:password` and type a password of at least 6 characters (nothing shows as you type). It saves only a salted hash, in `public/admin/lock.json`. Commit that file. To change the password, run the command again and commit; that locks out every open session. Until a password is set, the admin stays locked.

**On the live site** (works from any browser):

1. Create a GitHub token: **GitHub → Settings → Developer settings → Fine-grained tokens → Generate new token**. Under **Repository access**, choose **Only select repositories → Portfolio**. Under **Permissions → Contents**, choose **Read and write**.
2. Open `https://faisalyaseen00.github.io/Portfolio/admin/`, enter your admin password, then click **Sign In Using Access Token** and paste the token. The token is remembered in that browser; the password is asked again in each new tab.
3. Edit, then click **Save**. Each save is a commit to `main`, and the site updates about two minutes later.

**On your computer** (Chrome or Edge, no token needed):

1. Run `npm run dev` in your clone of this repo.
2. Open `http://localhost:4321/Portfolio/admin/index.html`, enter your admin password and click **Work with Local Repository**. Choose the repo folder.
3. Saves go straight into the files. Check the result at `http://localhost:4321/Portfolio/`, then commit in GitHub Desktop.

Where the content lives, if you ever want to edit it by hand:

| What | File |
|---|---|
| Profile, intro, photo, links | `src/data/site/profile.json` |
| About text, numbers, CVs | `src/data/site/about.json` |
| Experience and education | `src/data/site/experience.json` |
| Services and process | `src/data/site/services.json` |
| Tools strip | `src/data/site/tools.json` |
| Also built | `src/data/site/more.json` |
| Projects, one file each | `src/data/projects/*.json` |
| Photos | `src/assets/uploads/` |
| CV PDFs | `public/assets/cv/` |
| Colours, type, buttons | `src/styles/global.css` |

A missing photo shows a tinted placeholder, and an empty field is skipped, so a half-finished edit can't break the site.

How the admin is protected: the password screen keeps visitors out, along with anyone using a browser where your token is saved. Saving anything also needs your GitHub token, so even someone who got past the screen couldn't change the site. Use a password you don't use anywhere else: the hash is public in the repo.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). In the repo settings, set **Pages → Source** to **GitHub Actions** once.

The old `about.html`, `work.html`, `experience.html` and `contact.html` addresses redirect to the matching section, so existing links keep working.
