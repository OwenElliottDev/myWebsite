# 🖥️ [owenelliott.dev](https://owenelliott.dev) 🖥️

Welcome to the source code for my personal website! This is a static site built with Vite, React and TypeScript where I add all my articles, music and other bits and bobs.

## Interesting aspects of the site

There are couple of aspects of the site that I consider intersting enough to get their own section.

### How the Command Line works

When a user visits the site they are greeted with a command line which is intended to emulate the style and 'funcitonality' of the linux command line. This is obviously a complete farce and the implementation boils down to a bunch of conditional statements which is a lot less exciting and clever that it appears.

The fake directory structure is stored in a Map which provides the illusion of a directory structure that users can navigate.

### How articles are rendered

Each article is a markdown file in `src/articles/`, with its title, summary, hero image and tags in `src/utils/articleData.ts`. A single page component (`src/pages/article.tsx`) renders whichever one matches the URL.

### Static output

`npm run build` writes a plain static site to `dist/`. A small Vite plugin in `vite.config.ts` writes one HTML file per route (e.g. `articles/contemplation.html`) using the titles and descriptions in `src/routeMeta.ts`, so every URL loads directly on GitHub Pages and link previews show the right title and image. Routing after the first load is handled client-side by React Router.

To add a page, add a `<Route>` in `src/App.tsx` and an entry in `src/routeMeta.ts`.

## Setup

To set up for local development install the dependencies with `npm i`

## Running locally

To run the development server use `npm run dev`

To format the code use `npm run format`

Open [http://localhost:5173](http://localhost:5173) with your browser to see the result.

## Building

Run `npm run build`, then `npm run preview` to check the output in `dist/`.
