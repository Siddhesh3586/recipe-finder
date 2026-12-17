# Rasoi — Recipe Finder

**Live:** https://siddhesh3586.github.io/recipe-finder/

A mobile-first recipe finder that answers one question well: *what should we cook today?*

## Features

- **24 hand-picked recipes** — Indian favourites (paneer butter masala, dal tadka, aloo paratha, veg biryani…), Italian, Chinese, Mexican and continental, each with real ingredients and step-by-step instructions.
- **What's in your fridge?** — tap the ingredients you already have and recipes are ranked by how much of each dish you already own, with an animated match bar on every card.
- **Search & filters** — search by dish or ingredient, filter by cuisine, meal, max time, veg-only, favourites or your own recipes; sort by best match, quickest, easiest or name. Press `/` to jump to search.
- **Cooking mode** — open any recipe to tick off ingredients and steps, with a progress bar.
- **Serving scaler** — cooking for 1 or 10? Ingredient quantities rescale automatically, fractions and all (½, ¼, ¾).
- **Kitchen timer** — preset to the recipe's cooking time, with pause, +1 minute and a buzz when time is up.
- **Shopping list** — add the ingredients you're missing in one tap, tick them off at the shop, or copy the whole list to paste anywhere.
- **Favourites, recently viewed & cooked counter** — star dishes, jump back to what you viewed, and log every time you cook something.
- **Add your own recipes** — save family recipes with your own ingredients and steps; they join search, filters and the scaler like built-in ones.
- **Surprise me** — one tap, fate picks dinner.
- **Dark / light mode**, keyboard basics, `prefers-reduced-motion` support, and a warm terracotta-and-saffron design with spring animations.

## Tech

Plain HTML, CSS and vanilla JavaScript — no build step, no backend.
Favourites, your recipes, shopping list and history are stored only in your
browser via `localStorage`.

## Run locally

Open `index.html` in any browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Built by [Siddhesh](https://siddhesh3586.github.io/).
