# Indira Reyes Oviedo · personal website

A one-page website built with plain HTML, CSS and JavaScript. There is nothing to install and no build step: the files in this folder **are** the website.

This guide shows how to change the content yourself, right here on GitHub, without any coding knowledge.

---

## Contents

1. [How editing works](#1-how-editing-works)
2. [Where everything lives](#2-where-everything-lives)
3. [Rules for editing `data.js`](#3-rules-for-editing-datajs)
4. [Recipes](#4-recipes)
   - [Change the intro or contact text](#change-the-intro-or-contact-text)
   - [Add a case study](#add-a-case-study)
   - [Add or update a job](#add-or-update-a-job)
   - [Add a company to "Teams I've helped"](#add-a-company-to-teams-ive-helped)
   - [Change the impact numbers](#change-the-impact-numbers)
   - [Add a degree or certificate](#add-a-degree-or-certificate)
   - [Add a tool or know-how](#add-a-tool-or-know-how)
   - [Edit the How I work tickets](#edit-the-how-i-work-tickets)
   - [Edit or add a tarot card](#edit-or-add-a-tarot-card)
5. [Putting the site online](#5-putting-the-site-online)
6. [Checking your changes before they go live](#6-checking-your-changes-before-they-go-live)
7. [If something breaks](#7-if-something-breaks)

---

## 1. How editing works

You can do everything in the browser on github.com:

1. Open a file in this repository (for example `js/data.js`).
2. Click the **pencil icon** ✏️ at the top right of the file to edit it.
3. Make your change.
4. Click **Commit changes…**, write a short note about what you changed (for example "Update Amex role"), and click **Commit changes** again.

Once the site is on Vercel (see [section 5](#5-putting-the-site-online)), every change you commit goes live by itself within a minute or so.

To **upload an image** (a logo or a case-study stamp): open the folder it belongs in (for example `assets/thumbs`), click **Add file → Upload files**, drag the image in, and click **Commit changes**.

---

## 2. Where everything lives

| What you want to change | File |
| --- | --- |
| Name, job title, intro paragraphs | `index.html` |
| Contact text, LinkedIn link, email address | `index.html` |
| Teams I've helped (company logos) | `js/data.js` → `COMPANIES` |
| My impact (the four number cards) | `js/data.js` → `IMPACT` |
| Selected work (case studies) | `js/data.js` → `WORK` |
| Experience (jobs) | `js/data.js` → `EXPERIENCE` |
| How I work (tickets and quotes) | `js/data.js` → `HOW_I_WORK` |
| Education & certifications | `js/data.js` → `EDUCATION` |
| Toolkit chips | `js/data.js` → `TOOLS` |
| Know-how line | `js/data.js` → `KNOW_HOW` |
| Tarot cards in the cosmic check-in | `js/data.js` → `TAROT_DECK` and `TAROT_ART` |
| Case-study stamp images | `assets/thumbs/` |
| Logos | `assets/logos/` |

You should almost never need to touch `css/styles.css`, `js/main.js` or `js/tarot.js`. They control how things look and behave, not what they say.

**Tip:** `deck.html` is a page that shows every tarot card at once. It isn't linked from the site, but you can open it at `…/deck.html` to check your cards.

---

## 3. Rules for editing `data.js`

`data.js` is a list of entries. Each entry sits between `{` and `}` and looks like this:

```js
{
  title: "Token Services integration",
  company: "American Express",
},
```

Keep these five rules and nothing will break:

1. **Text goes inside double quotes:** `"like this"`.
2. **Every line inside an entry ends with a comma**, and so does every closing `},`.
3. **Don't delete the brackets** `{ }` and `[ ]`. Copy a whole entry from `{` to `},` when you want a new one.
4. **Apostrophes are fine** inside double quotes: `"I’m"` or `"I'm"` both work. If you need double quotes *inside* your text, use curly ones: `“like this”`.
5. **Lists inside an entry** use square brackets, with each item in quotes and a comma between items: `["First point", "Second point"]`.

If a section of the site suddenly disappears after an edit, one of these rules was broken. See [section 7](#7-if-something-breaks).

---

## 4. Recipes

### Change the intro or contact text

Open `index.html` and look for the comments that start with `✏️ EDIT`. The text right below them is what shows on the site. Change the words, but leave the parts in angle brackets (`<p>`, `<a href="…">`, `</a>`) as they are.

- The **email address** appears twice in the contact link: in `mailto:indira.reyes@gmail.com` and in the visible text. Change both.
- `<em>calm, shippable</em>` is the phrase with the yellow highlighter.

### Add a case study

**1. Make the stamp image.**
The cards use a stamp illustration on a transparent background.

- Size: **440 × 300 pixels**, stamp aligned to the left, transparent around it.
- Format: `.webp` is best; `.png` and `.jpg` also work.
- Name it in lowercase with dashes, for example `amex-payments.webp`.
- Upload it into `assets/thumbs/`.

**2. Add the entry.** In `js/data.js`, find `const WORK = [` and paste this at the position where the card should appear (the list is newest first):

```js
  {
    stamp: "amex-payments",
    company: "American Express",
    years: "2026",
    title: "Short title of the project",
    summary: "One sentence that shows on the card.",
    situation: "What was going on before you got involved.",
    actions: [
      "Something you did",
      "Something else you did",
    ],
    results: [
      "What changed because of it",
      "Another result, ideally with a number",
    ],
  },
```

- `stamp`: just the file name without `.webp`. For other formats, write the full name, for example `"amex-payments.png"`.
- `summary` shows on the card; `situation`, `actions` and `results` show in the side drawer that opens when someone clicks the card.

### Add or update a job

In `js/data.js`, find `const EXPERIENCE = [`. Newest job goes first:

```js
  {
    company: "American Express",
    role: "Manager, Technical Project Manager",
    dates: "May 2026 – now",
    shipped: ["The main thing you shipped"],
    improved: ["The main thing you improved"],
  },
```

- The logo appears automatically if `company` is spelled **exactly** like a company in `COMPANIES` (see the next recipe).
- Only the **first** line in `shipped` and `improved` is shown on the site.
- The first three jobs show; the rest appear behind "Show more", which updates its count by itself.

### Add a company to "Teams I've helped"

1. Upload a square logo (PNG, WebP or SVG, ideally 64 × 64 px or larger) to `assets/logos/`.
2. In `js/data.js`, add an entry to `const COMPANIES = [`:

```js
  {
    name: "Company Name",
    logo: "assets/logos/company-name.png",
  },
```

Add `outline: true,` if the logo is mostly white, so it gets a thin border. The running banner picks it up by itself.

### Change the impact numbers

In `js/data.js`, find `const IMPACT = [`. Each card has:

```js
  {
    number: "25%",
    word: "faster",
    text: "From request to release, across 13 teams.",
    company: "J.P. Morgan Chase",
  },
```

`number` shows large, `word` sits next to it in grey, and `company` is the small tag at the bottom. Four cards fit best, in a 2 × 2 grid.

### Add a degree or certificate

In `js/data.js`, find `const EDUCATION = [`:

```js
  {
    title: "Certified Scrum Master",
    detail: "Scrum Alliance",
    logo: "assets/logos/scrum-alliance.webp",
  },
```

- No logo yet? Leave out the `logo` line and add `letters: "AB",` instead. The tile then shows those letters.
- `fill: true,` makes a logo fill its whole square (useful for logos with their own background colour).

### Add a tool or know-how

**Toolkit chips:** in `js/data.js`, find `const TOOLS = [`:

```js
  {
    name: "Notion",
    logo: "assets/logos/notion.svg",
  },
```

Leave out `logo` to show the first letter instead. Add `square: true,` if the logo is a solid square, to round its corners slightly.

**Know-how line:** find `const KNOW_HOW = [` and add or remove items in the list, for example `"Kubernetes",`.

### Edit the How I work tickets

In `js/data.js`, find `const HOW_I_WORK = [`. Each ticket has a title, a short text, one or more labels, and the recommendation quote that opens from the comment icon:

```js
  {
    id: "IRO-1",
    title: "Commitments are not assumptions",
    text: "One or two sentences about how you work.",
    labels: ["Delivery"],
    quote: "…the quote from the recommendation…",
    name: "N. Turci",
    initials: "NT",
    role: "Digital Product Manager, American Express",
  },
```

Three tickets fit in one row on desktop.

### Edit or add a tarot card

**Change a reading or a name:** in `js/data.js`, find `const TAROT_DECK = [` and edit `name` or `reading`.

**Add a card:**

```js
  {
    number: "XIV",
    name: "The Handover",
    icon: "star",
    reading: "A short, kind, slightly funny message.",
  },
```

- `number` is the number of the classic tarot card it's based on (in Roman numerals).
- `icon` must be one of the names in `TAROT_ART` (for example `flag`, `star`, `moon`, `sun`, `globe`, `chain`). You can reuse an existing one.

**Draw a new icon:** in `TAROT_ART`, copy an existing icon and give it a new name. Each icon is 15 rows of 15 characters: `#` is a filled pixel and `.` is empty. Every row must be exactly 15 characters long. The colours (the sunset gradient) are added automatically.

Every new card is shuffled into the deck by itself. Open `deck.html` to see all the cards.

---

## 5. Putting the site online

The site is hosted on [Vercel](https://vercel.com), which is free for personal sites. Vercel watches this GitHub repository: every time a change is committed, it publishes the new version automatically.

### Before you start

Vercel can only see repositories that belong to the GitHub account you sign in with. If this repository isn't under your own GitHub account yet, ask whoever set it up to either **transfer it to you** (Settings → General → Danger Zone → Transfer ownership) or **add you as a collaborator** (Settings → Collaborators).

### First-time setup (about 5 minutes)

1. Go to [vercel.com/signup](https://vercel.com/signup) and choose **Continue with GitHub**. Pick the free **Hobby** plan.
2. Go to [vercel.com/new](https://vercel.com/new). Under **Import Git Repository**, find `indira-website` and click **Import**.
   - Don't see it? Click **Adjust GitHub App Permissions** (or **Configure GitHub App**), allow access to `indira-website`, then come back.
3. On the **Configure Project** screen:
   - **Framework Preset:** choose **Other**.
   - **Root Directory:** leave as it is (`./`).
   - **Build and Output Settings:** leave everything empty. This site has no build step.
4. Click **Deploy**. After a few seconds you'll see a preview of the site and a web address like `indira-website.vercel.app`.

That's it. From now on, every change you commit to the `main` branch goes live by itself within a minute or so. You can watch each update on the project's **Deployments** page in Vercel.

### Using your own domain (optional)

1. In Vercel, open the project and go to **Settings → Domains**.
2. Type your domain (for example `indirareyes.com`) and click **Add**.
3. Vercel shows one or two DNS records. Copy them into your domain provider's DNS settings (GoDaddy, Namecheap, Squarespace Domains and so on).
4. Once the provider has updated (usually minutes, sometimes a few hours), Vercel shows a green tick and adds HTTPS automatically.

### If a deployment fails or the site shows "404"

Open the project in Vercel → **Settings → Build and Deployment** and check that **Framework Preset** is **Other**, the **Build Command** is empty and the **Output Directory** is empty. Then go to **Deployments**, open the ⋯ menu on the latest one and choose **Redeploy**.

---

## 6. Checking your changes before they go live

For small text edits, committing on GitHub and checking the live site is usually enough.

For bigger changes, you can preview on your own computer first:

1. On the repository's main page, click the green **Code** button → **Download ZIP**.
2. Unzip it and make your edits in any text editor (TextEdit in plain-text mode, or the free VS Code).
3. Double-click `index.html` to open it in your browser. Refresh after each change.
4. When you're happy, upload the changed files back to GitHub (**Add file → Upload files**, into the matching folder).

---

## 7. If something breaks

**A section disappeared, or the page looks empty below a certain point.**
Most likely a missing comma or quote in `data.js`. To find it:

1. Open the site in Chrome, right-click anywhere and choose **Inspect**, then open the **Console** tab.
2. You'll see a red message like `Uncaught SyntaxError … data.js:123`. The number is the line in `data.js` where the problem is, or the line just before it.
3. Check that line against the [five rules](#3-rules-for-editing-datajs).

**You want to undo a change completely.**
Open the file on GitHub, click **History**, open the version from before your change, click the **⋯** menu → **View file**, copy the content, and paste it back into the file with the pencil icon. Or ask whoever set up the site to revert the commit.

**An image doesn't show.**
Check that the file name in `data.js` matches the uploaded file **exactly**, including capital letters and the ending (`.png` vs `.webp`).

---

## Files

```
index.html          page structure, intro and contact text
deck.html           reference page showing every tarot card (not linked from the site)
css/styles.css      all styles
js/data.js          the content: everything listed in section 2
js/main.js          page behaviour: banner, carousel and drawer, menu, clock, comments
js/tarot.js         the moon button and the cosmic check-in
assets/thumbs/      case-study stamp images
assets/logos/       company, tool and certificate logos
```
