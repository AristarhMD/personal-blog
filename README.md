# Frontend Mentor - Personal blog solution

This is a solution to the [Personal blog challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/personal-blog-lJpVCnmozL). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Features](#features)
  - [Screenshot](#screenshot)
  - [Links](#links)
  - [Running locally](#running-locally)
  - [Project structure](#project-structure)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Browse the Home, Blog, About and Newsletter pages and read each article on its own page
- Switch between a light and a dark theme
- Receive an error message when the newsletter form is submitted with an empty or badly formatted email address

### Features

- **Multi-page site** – Home (`/`), Blog (`/blog`), a page per article (`/blog/:slug`), About (`/about`) and Newsletter (`/newsletter`), all sharing one header and footer. The page scrolls back to the top on every route change.
- **Articles from a JSON file** – the eight posts (title, slug, date, description and markdown content) live in `data.json`. The Home page and the Blog page list them, and each article is rendered from its markdown.
- **Rich article content** – GitHub-flavoured markdown with tables, code blocks and images with captions. External links open in a new tab, and blockquotes that start with **Tip:**, **Warning:** or **Information:** become coloured callout boxes with an icon.
- **Light and dark themes** – the toggle in the header switches the theme and remembers the choice. On a first visit, the theme follows the system setting.
- **Responsive navigation** – an inline navigation with an animated underline on desktop, and a hamburger button that expands a menu card on mobile.
- **Newsletter form** – validation on submit: "This field can't be empty.", "Please enter a valid email address." or a green success message. The input border changes colour to match.
- **Hover and focus states** – links, buttons and social icons have hover styles and a visible focus ring.

### Screenshot

![Desktop view, light theme](./design/desk-light.png)
![Desktop view, dark theme](./design/desk-dark.png)
![Mobile view, light theme](./design/mob-light.png)
![Mobile view, dark theme](./design/mob-dark.png)
![Mobile navigation menu, dark theme](./design/mob-dark-menu.png)
![Newsletter form, dark theme](./design/mob-dark-newsletter.png)
![Newsletter form with an error](./design/mob-dark-newsletter-error.png)
![Newsletter form after subscribing](./design/mob-dark-newsletter-success.png)

### Links

- Solution URL: [Add solution URL here](https://github.com/AristarhMD/personal-blog.git)
- Live Site URL: [Add live site URL here](https://personal-blog-vn.netlify.app/)

### Running locally

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# lint the code
npm run lint

# create a production build in dist/
npm run build

# preview the production build
npm run preview
```

> **Note:** the site uses client-side routing, so a direct visit to a URL like `/blog/overcoming-imposter-syndrome` only works if the host serves `index.html` for every route. On Netlify, for example, add a `public/_redirects` file containing `/*  /index.html  200`.

### Project structure

```
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
├── design                          # Screenshots used in this README
├── public
│   └── images                      # Avatar, workspace photos, background patterns, icons
└── src
    ├── main.jsx                    # App entry point (BrowserRouter)
    ├── App.jsx                     # Routes
    ├── index.css                   # Tailwind import, theme and light/dark tokens, type presets, article styles
    ├── data.json                   # The articles: title, slug, date, description, markdown content
    └── components
        ├── StaticData.jsx          # Shared layout: Header + page (Outlet) + Footer
        ├── ScrollToTop.jsx         # Scrolls to the top on route change
        ├── Home.jsx
        ├── Blog.jsx
        ├── Article.jsx             # Renders one article from its markdown
        ├── About.jsx
        ├── Newsletter.jsx          # Form and validation
        ├── MarkdownComponents.jsx  # Custom renderers: callouts, tables, links, images
        └── reusable
            ├── Header.jsx          # Navigation, mobile menu, theme toggle
            ├── Footer.jsx
            ├── SocialList.jsx
            ├── LatestArticlesCard.jsx
            └── Divider.jsx
```

## My process

### Built with

- Semantic HTML5 markup
- [React 19](https://react.dev/) - JS library
- [React Router](https://reactrouter.com/) - Client-side routing with a shared layout route
- [react-markdown](https://github.com/remarkjs/react-markdown) and [remark-gfm](https://github.com/remarkjs/remark-gfm) - Rendering the articles' markdown, including tables
- [Vite](https://vite.dev/) - Dev server and build tool
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`) - Utility-first styling with design tokens defined in CSS
- CSS `light-dark()` - One set of colour tokens for both themes
- `localStorage` - Remembering the chosen theme
- CSS Grid
- Flexbox
- Mobile-first workflow
- [ESLint](https://eslint.org/) - Flat config with the React Hooks and React Refresh rules
- [DM Sans](https://fonts.google.com/specimen/DM+Sans) and [Fira Code](https://fonts.google.com/specimen/Fira+Code) - Typefaces from Google Fonts

### What I learned

**Theming with `light-dark()`.** Each colour token is defined once with its light and dark value, so components just use a class like `text-n7n0` and never need `dark:` variants. The toggle only has to switch `color-scheme` by putting a `light` or `dark` class on `<html>`, and it also stores the choice:

```css
:root {
  color-scheme: light dark;
}

html.light {
  color-scheme: light;
}

html.dark {
  color-scheme: dark;
}

@theme {
  --color-n7n0: light-dark(var(--color-neutral-700), var(--color-neutral-0));
  --color-n1n9: light-dark(var(--color-neutral-100), var(--color-neutral-900));
}
```

```jsx
const [isDark, setIsDark] = useState(() => {
  const prefTheme = localStorage.getItem("prefTheme");
  return prefTheme === null ? null : prefTheme === "dark" ? true : false;
});

function handleThemeToggle(mode) {
  setIsDark(mode);

  if (mode === true) {
    document.documentElement.classList.add("dark");
    document.documentElement.classList.remove("light");
    localStorage.setItem("prefTheme", "dark");
  } else {
    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
    localStorage.setItem("prefTheme", "light");
  }
}
```

**Turning markdown into styled components.** `react-markdown` lets me replace how each element is rendered. A blockquote whose bold title starts with `Tip:`, `Warning:` or `Information:` becomes a coloured `<aside>` callout, and any other blockquote falls back to the normal quote style. So callouts can be written in plain markdown, as `> **Tip: Bring a small notebook on your hikes**`:

```jsx
const match = title.match(/^(Tip|Warning|Information)\s*:/i);

if (match) {
  const { icon, tone } = CALLOUTS[match[1].toLowerCase()];

  return (
    <aside
      role="note"
      className={`my-6 rounded-lg border px-5 py-4 ... ${tone}`}
    >
      {icon}
      {/* title and body */}
    </aside>
  );
}

// Falls through to .article-content blockquote styles
return <blockquote>{children}</blockquote>;
```

```jsx
<Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
  {article.content}
</Markdown>
```

**A shared layout with nested routes.** The header and footer live in one layout route, and each page is rendered into its `<Outlet />`. Nesting `/blog` gives the list page at the index and the article page at `:slug`:

```jsx
<Routes>
  <Route element={<StaticData />}>
    <Route index element={<Home />} />

    <Route path="/blog">
      <Route index element={<Blog />} />
      <Route path=":slug" element={<Article />} />
    </Route>

    <Route path="/about" element={<About />} />
    <Route path="/newsletter" element={<Newsletter />} />
  </Route>
</Routes>
```

**Animating a menu with `height: auto`.** Heights can't be animated to `auto`, but grid rows can. The mobile menu animates its wrapper from `0fr` to `1fr`, and the inner element with `min-h-0` and `overflow-hidden` clips the content while it grows:

```jsx
<div
  className={`grid overflow-hidden w-full ${isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0 mt-0"} ease-in-out transition-all duration-300`}
>
  <div className="min-h-0 overflow-hidden">{/* menu card */}</div>
</div>
```

**Form state with three values.** The newsletter's `invalid` flag is `null` before the first submit, `true` after an error and `false` after success. That's enough to choose the message, the icon, the text colour and the border colour without any extra state:

```jsx
const [status, setStatus] = useState({ invalid: null, message: null });

const borderStyle =
  status.invalid === null
    ? "border-n3n6"
    : status.invalid
      ? "border-r6r4"
      : "border-g7g5";
```

### Continued development

- **Bugs**
  - Opening an unknown article URL (for example `/blog/nothing`) crashes the page: `Article.jsx` reads `article.publishedAt` on `undefined`. There's also no catch-all route, so unknown paths render nothing. A "Page not found" view would cover both.
- **Newsletter** – nothing is sent anywhere yet. Connecting a service, clearing the input on success and linking the message to the field with `aria-describedby` are the next steps.
- **HTML structure and accessibility**
  - The links in the collapsed mobile menu can still be reached with the keyboard, so use `inert` or `hidden` while it's closed.
  - The social icons all link to generic homepages (x.com, github.com, linkedin.com and frontendmentor.io), not to profiles.
- **Code structure**
  - The four `NavLink` class strings in `Header.jsx` and the four near-identical `<li>`s in `SocialList.jsx` could be generated from arrays.
  - The theme logic would be easier to reuse as a `useTheme` hook.
  - `npm run lint` reports one error in `MarkdownComponents.jsx` (`react-refresh/only-export-components`). Putting the `Blockquote` component and the `markdownComponents` map in separate files fixes it.
- **Performance** – the production JavaScript is about 477 KB (152 KB gzipped), mostly the markdown libraries. Loading the `Article` route with `React.lazy` would keep them off the other pages.
- **Next steps** – the data could move from `data.json` to a headless CMS, as the challenge suggests, and animations could be added to page transitions.
- **Cleanup** – remove the unused files in `public/images` (the `icon-*.svg`, `logo-*.svg` and `favicon-32x32.png`, since the icons are inlined in the components), return `null` from `ScrollToTop`, and rename `StaticData` to something like `Layout`.

### Useful resources

- [React documentation](https://react.dev/) - Reference for hooks, effects and rendering lists.
- [React Router documentation](https://reactrouter.com/) - Layout routes, nested routes and `NavLink`.
- [react-markdown](https://github.com/remarkjs/react-markdown) - Replacing how markdown elements are rendered with the `components` prop.
- [MDN: light-dark()](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark) - Picking a colour per colour scheme.
- [Tailwind CSS documentation](https://tailwindcss.com/docs) - Covers the v4 CSS-first setup with `@theme` and `@utility`.

### AI Collaboration

I used an AI assistant to help write the markdown rendering components in `MarkdownComponents.jsx` (the callouts, tables and images), as noted in a comment at the top of that file.

## Author

- GitHub - [@Victor Nani](https://github.com/AristarhMD)
- Frontend Mentor - [@Victor Nani](https://www.frontendmentor.io/profile/AristarhMD)
- LinkedIn - [@Victor Nani](https://www.linkedin.com/in/victor-nani-4b7a13179/)

## Acknowledgments

Thanks to [Frontend Mentor](https://www.frontendmentor.io) for the challenge, the design and the starter assets.
