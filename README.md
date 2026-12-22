<a id="top"></a>

<p align="center">
  <a href="https://mahmoudnagiubx.github.io/mahmoud-portfolio/"><img src="docs/images/home.webp" alt="Home page of Mahmoud Nagiub's portfolio site" width="100%" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-7C3AED?style=flat-square&logo=react&logoColor=white" alt="React: 19" />
  <img src="https://img.shields.io/badge/Vite-7-7C3AED?style=flat-square&logo=vite&logoColor=white" alt="Vite: 7" />
  <img src="https://img.shields.io/badge/Tailwind-4-7C3AED?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind: 4" />
</p>

<p align="center">
  <a href="https://mahmoudnagiubx.github.io/mahmoud-portfolio/"><b>Open the site</b></a> &nbsp;•&nbsp; <a href="#run-it-locally"><b>Run it locally</b></a> &nbsp;•&nbsp; <a href="#change-the-content"><b>Change the content</b></a> &nbsp;•&nbsp; <a href="#publish-it"><b>Publish it</b></a>
</p>

## Overview

My personal site. It introduces who I am, shows my main projects with a picture and a link to the code of each one, and lists my education, training and certificates.

## Run it locally

You need Node.js 20.19 or newer.

```bash
git clone https://github.com/MahmoudNagiubX/mahmoud-portfolio.git
cd mahmoud-portfolio
npm ci
npm run dev
```

Then open the address shown in the terminal.

## Change the content

| To change | Edit |
| :--- | :--- |
| Text, projects, skills and links | The `portfolio` object at the top of `src/App.jsx` |
| Project pictures | `public/projects/` |
| Photo and CV | `public/profile.jpg` and `public/Mahmoud_Nagiub_CV.pdf` |

## Publish it

```bash
npm run deploy
```

This builds the site and updates the `gh-pages` branch, which GitHub Pages serves.

## Good to know

The contact form does not send anything by itself. It opens the visitor's email app with the message filled in.

<p align="center">
  Made by <a href="https://github.com/MahmoudNagiubX">Mahmoud Nagiub</a> &nbsp;•&nbsp; <a href="#top">Back to top</a>
</p>
