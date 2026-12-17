'use strict';
/* Rasoi — Recipe Finder. Everything runs locally; favourites, your own
   recipes, shopping list and cooked counts live in localStorage. */

const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* qty, unit, name — qty 0 means "to taste / as needed" */
const RECIPES = [
{id:'paneer-butter-masala',name:'Paneer Butter Masala',emoji:'🧀',cuisine:'Indian',meal:'Dinner',time:35,diff:2,veg:true,spice:2,servings:3,
 desc:'Silky tomato-cashew gravy hugging soft paneer cubes. Restaurant taste, ghar par.',
 ing:[[250,'g','paneer, cubed'],[3,'','tomato, chopped'],[1,'','onion, chopped'],[10,'','cashew nuts'],[2,'tbsp','butter'],[0.5,'cup','fresh cream'],[1,'tbsp','ginger-garlic paste'],[1,'tsp','garam masala'],[1,'tsp','Kashmiri chilli powder'],[1,'tsp','kasuri methi'],[0,'','salt to taste']],
 steps:['Sauté onion, tomato and cashews in a little butter for 8 minutes, then blend into a smooth paste.','Melt the remaining butter, add ginger-garlic paste and cook 1 minute till fragrant.','Pour in the paste with chilli powder and salt. Simmer 6–7 minutes till the fat glistens on top.','Stir in cream and garam masala, then fold in the paneer gently.','Crush kasuri methi between your palms over the gravy, rest 2 minutes and serve with naan.']},
{id:'masala-maggi',name:'Masala Maggi, Hostel Style',emoji:'🍜',cuisine:'Indian',meal:'Snack',time:12,diff:1,veg:true,spice:2,servings:1,
 desc:'The 2-minute legend, upgraded with veggies and a squeeze of lemon.',
 ing:[[1,'pack','instant noodles with tastemaker'],[0.5,'','onion, sliced'],[1,'','tomato, chopped'],[0.5,'cup','mixed vegetables (peas, carrot, capsicum)'],[1,'','green chilli, slit'],[1,'tsp','butter'],[0.5,'','lemon'],[0,'','coriander leaves']],
 steps:['Melt butter and sauté onion and green chilli for 2 minutes.','Add tomato and vegetables; cook till the tomato softens.','Pour in 1½ cups water, bring to a boil, add noodles and the tastemaker.','Cook 2–3 minutes, stirring, till it is saucy — not soupy.','Finish with lemon juice and coriander. Eat straight from the pan, hostel rules.']},
{id:'dal-tadka',name:'Dal Tadka',emoji:'🍲',cuisine:'Indian',meal:'Lunch',time:30,diff:1,veg:true,spice:2,servings:4,
 desc:'Golden arhar dal with a sizzling ghee-garlic tadka poured on top.',
 ing:[[1,'cup','arhar / toor dal (lentils)'],[1,'','tomato, chopped'],[1,'','onion, chopped'],[0.5,'tsp','turmeric powder'],[2,'tbsp','ghee'],[4,'cloves','garlic, sliced'],[2,'','dry red chillies'],[1,'tsp','cumin seeds'],[0,'','salt and coriander']],
 steps:['Pressure-cook dal with turmeric, tomato and 3 cups water for 4 whistles.','Whisk the dal smooth, add salt and simmer 5 minutes. Add hot water if too thick.','Heat ghee in a small pan; add cumin, garlic and red chillies till the garlic turns golden.','Pour the sizzling tadka over the dal — do not stir immediately, let it perfume the top.','Garnish with coriander and serve with jeera rice.']},
{id:'chicken-curry',name:'Ghar Wali Chicken Curry',emoji:'🍗',cuisine:'Indian',meal:'Dinner',time:45,diff:2,veg:false,spice:3,servings:4,
 desc:'Sunday-style chicken curry with browned onions and whole spices.',
 ing:[[750,'g','chicken, curry cut'],[3,'','onion, finely sliced'],[2,'','tomato, pureed'],[0.5,'cup','curd / yogurt'],[2,'tbsp','ginger-garlic paste'],[2,'tbsp','mustard oil'],[1,'tsp','turmeric powder'],[2,'tsp','coriander powder'],[1,'tsp','garam masala'],[2,'','bay leaves'],[0,'','salt to taste']],
 steps:['Heat mustard oil till it just smokes, then add bay leaves and onions. Brown slowly, 12 minutes.','Add ginger-garlic paste and tomato puree; cook till oil separates.','Whisk in curd on low heat, then all the ground spices and salt.','Add chicken, coat well, cover and cook 20 minutes in its own juices.','Add 1 cup hot water, simmer 8 minutes, finish with garam masala and coriander.']},
{id:'aloo-paratha',name:'Aloo Paratha',emoji:'🫓',cuisine:'Indian',meal:'Breakfast',time:30,diff:2,veg:true,spice:1,servings:4,
 desc:'Crisp, ghee-roasted parathas stuffed with spiced potato. Dahi on the side, obviously.',
 ing:[[2,'cup','whole wheat flour'],[3,'','potato, boiled and mashed'],[1,'','green chilli, minced'],[1,'tsp','amchur (dry mango powder)'],[1,'tsp','ajwain'],[0.5,'tsp','red chilli powder'],[2,'tbsp','ghee, for roasting'],[0,'','salt and coriander']],
 steps:['Knead flour with water and a pinch of salt into a soft dough. Rest 15 minutes.','Mix potato with chilli, amchur, ajwain, chilli powder, salt and coriander.','Roll a dough ball into a small disc, place filling in the centre, seal and roll gently.','Roast on a hot tawa, flipping and brushing ghee till both sides are golden and crisp.','Serve hot with curd, butter or pickle.']},
{id:'veg-biryani',name:'Veg Dum Biryani',emoji:'🍚',cuisine:'Indian',meal:'Lunch',time:50,diff:3,veg:true,spice:2,servings:4,
 desc:'Fragrant layered rice with saffron milk, fried onions and mint.',
 ing:[[2,'cup','basmati rice'],[2,'cup','mixed vegetables'],[1,'','onion, sliced and fried crisp'],[0.75,'cup','curd / yogurt'],[2,'tbsp','biryani masala'],[0.25,'cup','warm milk with saffron'],[2,'tbsp','ghee'],[0,'','mint and coriander leaves'],[0,'','whole spices (bay, cardamom, cloves)']],
 steps:['Soak rice 30 minutes. Boil with whole spices till 70% cooked; drain.','Marinate vegetables in curd and biryani masala for 15 minutes, then cook 8 minutes.','Layer: vegetables, rice, fried onions, mint, saffron milk and ghee. Repeat once.','Seal the pot with a tight lid and cook on the lowest flame (dum) for 20 minutes.','Rest 10 minutes, then fluff gently from the sides. Serve with raita.']},
{id:'chole',name:'Amritsari Chole',emoji:'🫘',cuisine:'Indian',meal:'Lunch',time:40,diff:2,veg:true,spice:2,servings:4,
 desc:'Dark, tangy chickpeas that taste like they simmered all afternoon.',
 ing:[[2,'cup','chickpeas, soaked overnight'],[2,'','onion, pureed'],[2,'','tomato, pureed'],[1,'tbsp','ginger-garlic paste'],[2,'tbsp','chole masala'],[1,'tsp','anardana powder'],[1,'','tea bag (for colour)'],[2,'tbsp','oil'],[0,'','salt, ginger juliennes']],
 steps:['Pressure-cook chickpeas with the tea bag and salt for 6 whistles. Discard the tea bag.','Brown onion puree in oil, add ginger-garlic paste and tomato puree; cook till oil separates.','Add chole masala and anardana, then the chickpeas with their cooking water.','Simmer 15 minutes, mashing a few chickpeas to thicken the gravy.','Top with ginger juliennes and serve with bhature or rice.']},
{id:'poha',name:'Kanda Poha',emoji:'🍋',cuisine:'Indian',meal:'Breakfast',time:15,diff:1,veg:true,spice:1,servings:2,
 desc:'Feather-light flattened rice with peanuts, curry leaves and lemon.',
 ing:[[2,'cup','poha (flattened rice)'],[1,'','onion, chopped'],[1,'','potato, finely diced'],[2,'tbsp','peanuts'],[1,'tsp','mustard seeds'],[8,'','curry leaves'],[0.5,'tsp','turmeric powder'],[1,'','green chilli'],[0.5,'','lemon'],[0,'','salt, sugar, coriander']],
 steps:['Rinse poha in a colander, sprinkle salt and a pinch of sugar, rest 5 minutes.','Heat oil, fry peanuts till crisp and set aside. In the same oil pop mustard seeds and curry leaves.','Sauté onion, potato and chilli till the potato is tender.','Add turmeric and the poha; toss gently on low heat for 2 minutes.','Finish with lemon, peanuts and coriander.']},
{id:'palak-paneer',name:'Palak Paneer',emoji:'🥬',cuisine:'Indian',meal:'Dinner',time:30,diff:2,veg:true,spice:1,servings:3,
 desc:'Vivid green spinach gravy — the trick is blanching, then ice water.',
 ing:[[250,'g','paneer, cubed'],[300,'g','spinach leaves'],[1,'','onion, chopped'],[1,'','tomato, chopped'],[4,'cloves','garlic'],[1,'inch','ginger'],[0.25,'cup','fresh cream'],[1,'tsp','garam masala'],[0,'','salt to taste']],
 steps:['Blanch spinach 2 minutes, plunge into ice water, then blend with ginger and chilli.','Sauté garlic and onion, add tomato and cook till soft.','Pour in the spinach puree, salt and garam masala; simmer just 4 minutes to keep the colour.','Fold in paneer and cream; warm through without boiling hard.','Serve with roti or jeera rice.']},
{id:'egg-fried-rice',name:'Egg Fried Rice',emoji:'🍳',cuisine:'Chinese',meal:'Dinner',time:15,diff:1,veg:false,spice:1,servings:2,
 desc:'Smoky, takeaway-style fried rice. Yesterday\u2019s rice works best.',
 ing:[[3,'cup','cooked rice, chilled'],[3,'','egg'],[1,'cup','mixed vegetables, finely chopped'],[3,'','spring onion'],[2,'tbsp','soy sauce'],[1,'tsp','vinegar'],[0.5,'tsp','black pepper'],[2,'tbsp','oil']],
 steps:['Scramble eggs in hot oil, break into pieces and set aside.','Stir-fry vegetables on high heat for 2 minutes — keep the crunch.','Add rice, soy sauce, vinegar and pepper. Toss on high flame till slightly smoky.','Fold the egg back in with spring onion greens.','Taste, adjust salt, serve immediately.']},
{id:'hakka-noodles',name:'Veg Hakka Noodles',emoji:'🥡',cuisine:'Chinese',meal:'Dinner',time:20,diff:1,veg:true,spice:1,servings:2,
 desc:'Street-style noodles with crunchy cabbage and that chilli-garlic kick.',
 ing:[[200,'g','hakka noodles'],[1,'cup','cabbage, shredded'],[1,'','capsicum, julienned'],[1,'','carrot, julienned'],[4,'cloves','garlic, minced'],[2,'tbsp','soy sauce'],[1,'tbsp','chilli sauce'],[1,'tsp','vinegar'],[2,'tbsp','oil']],
 steps:['Boil noodles till just done, drain and toss with a little oil.','Heat oil till smoking; add garlic and all vegetables. Stir-fry 2 minutes on high.','Add soy, chilli sauce and vinegar; toss once.','Add noodles and toss with two forks till every strand is glossy.','Serve hot with extra chilli sauce.']},
{id:'alfredo-pasta',name:'White Sauce Pasta',emoji:'🍝',cuisine:'Italian',meal:'Dinner',time:25,diff:2,veg:true,spice:0,servings:2,
 desc:'Creamy, cheesy béchamel pasta with sweet corn and capsicum.',
 ing:[[200,'g','penne pasta'],[2,'tbsp','butter'],[2,'tbsp','flour (maida)'],[2,'cup','milk'],[0.5,'cup','cheese, grated'],[0.5,'cup','sweet corn'],[1,'','capsicum, diced'],[1,'tsp','mixed herbs'],[0.5,'tsp','chilli flakes'],[0,'','salt and pepper']],
 steps:['Boil pasta in salted water till al dente. Save a cup of pasta water.','Melt butter, whisk in flour and cook 1 minute without browning.','Add milk slowly, whisking, till the sauce thickens and coats a spoon.','Stir in cheese, herbs, chilli flakes, corn and capsicum.','Toss pasta through with a splash of pasta water. Serve immediately.']},
{id:'arrabbiata',name:'Pasta Arrabbiata',emoji:'🌶️',cuisine:'Italian',meal:'Dinner',time:20,diff:1,veg:true,spice:2,servings:2,
 desc:'Fiery tomato-garlic sauce, five ingredients, zero fuss.',
 ing:[[200,'g','penne pasta'],[4,'','tomato, blanched and crushed'],[5,'cloves','garlic, sliced'],[1,'tsp','chilli flakes'],[2,'tbsp','olive oil'],[0,'','basil leaves'],[0,'','salt and a pinch of sugar']],
 steps:['Boil pasta till al dente; save pasta water.','Warm olive oil, gently fry garlic and chilli flakes till golden at the edges.','Add tomatoes, salt and sugar; simmer 10 minutes till glossy.','Toss pasta in the sauce with pasta water till it clings.','Tear basil over the top and serve.']},
{id:'margherita',name:'Homemade Margherita Pizza',emoji:'🍕',cuisine:'Italian',meal:'Dinner',time:60,diff:3,veg:true,spice:0,servings:2,
 desc:'Blistered crust, bright tomato, molten mozzarella — from your own oven or tawa.',
 ing:[[2,'cup','flour (maida)'],[1,'tsp','instant yeast'],[1,'tsp','sugar'],[0.75,'cup','warm water'],[0.5,'cup','tomato pizza sauce'],[150,'g','mozzarella cheese'],[0,'','basil leaves'],[1,'tbsp','olive oil'],[0,'','salt']],
 steps:['Mix flour, yeast, sugar, salt and warm water; knead 8 minutes till smooth. Rise 45 minutes.','Stretch the dough on a floured tray, keeping a puffy rim.','Spread a thin layer of sauce, scatter mozzarella.','Bake at your oven\u2019s hottest (250°C) for 8–10 minutes till blistered.','Finish with basil and olive oil. Slice and serve.']},
{id:'quesadilla',name:'Cheese & Corn Quesadilla',emoji:'🌮',cuisine:'Mexican',meal:'Snack',time:15,diff:1,veg:true,spice:1,servings:2,
 desc:'Crisp tortillas, molten cheese pull, sweet corn and jalapeño heat.',
 ing:[[4,'','flour tortillas (or thin rotis)'],[1,'cup','cheese, grated'],[0.5,'cup','sweet corn'],[1,'','capsicum, finely diced'],[2,'tbsp','pickled jalapeños'],[1,'tsp','taco seasoning'],[1,'tbsp','butter']],
 steps:['Mix cheese, corn, capsicum, jalapeños and seasoning.','Spread filling over half of each tortilla and fold.','Toast in butter on medium heat, 2 minutes per side, till crisp and molten.','Rest 1 minute (the cheese pull needs patience), cut into wedges.','Serve with salsa or ketchup.']},
{id:'burrito-bowl',name:'Burrito Bowl',emoji:'🥙',cuisine:'Mexican',meal:'Lunch',time:30,diff:2,veg:true,spice:2,servings:2,
 desc:'Cilantro rice, spiced rajma, corn salsa and creamy curd drizzle.',
 ing:[[1.5,'cup','cooked rice'],[1,'cup','rajma / kidney beans, cooked'],[0.5,'cup','sweet corn'],[1,'','tomato, diced'],[1,'','onion, diced'],[0.5,'','lemon'],[0.5,'cup','curd / yogurt'],[1,'tsp','cumin powder'],[0,'','coriander, salt, chilli flakes']],
 steps:['Toss warm rice with lemon, coriander and salt.','Simmer rajma with cumin, chilli and a splash of its liquid for 8 minutes.','Mix tomato, onion, corn, lemon and salt for a quick salsa.','Bowl it up: rice, rajma, salsa in sections.','Drizzle whisked curd and shower with coriander.']},
{id:'masala-omelette',name:'Masala Omelette',emoji:'🥚',cuisine:'Indian',meal:'Breakfast',time:10,diff:1,veg:false,spice:2,servings:1,
 desc:'Fluffy, spicy, dhaba-style — with buttered toast it is a full meal.',
 ing:[[3,'','egg'],[1,'','onion, finely chopped'],[1,'','tomato, finely chopped'],[1,'','green chilli, minced'],[0.25,'tsp','turmeric powder'],[0.5,'tsp','red chilli powder'],[1,'tbsp','butter'],[0,'','salt and coriander']],
 steps:['Whisk eggs with salt, turmeric and chilli powder till frothy.','Stir in onion, tomato, chilli and coriander.','Pour into a hot buttered pan; swirl to spread.','Cook on medium till the edges set, fold in half.','Serve with buttered toast and chai.']},
{id:'banana-pancakes',name:'Banana Pancakes',emoji:'🥞',cuisine:'Continental',meal:'Breakfast',time:15,diff:1,veg:true,spice:0,servings:2,
 desc:'Three-ingredient, naturally sweet pancakes. Sunday sorted.',
 ing:[[2,'','ripe banana'],[2,'','egg'],[0.5,'cup','flour (atta or maida)'],[0.5,'tsp','baking powder'],[0.25,'tsp','cinnamon'],[1,'tbsp','butter'],[0,'','honey, to serve']],
 steps:['Mash bananas smooth, whisk in eggs.','Fold in flour, baking powder and cinnamon — lumps are fine.','Rest the batter 5 minutes.','Cook small ladles in butter, 2 minutes per side, till golden.','Stack, drizzle honey, serve warm.']},
{id:'mushroom-toast',name:'Garlic Mushroom Toast',emoji:'🍄',cuisine:'Continental',meal:'Snack',time:15,diff:1,veg:true,spice:0,servings:2,
 desc:'Buttery, garlicky mushrooms piled on crisp sourdough or bread.',
 ing:[[250,'g','mushroom, sliced'],[4,'slices','bread'],[5,'cloves','garlic, minced'],[2,'tbsp','butter'],[0.25,'cup','fresh cream'],[1,'tsp','mixed herbs'],[0,'','salt, pepper, parsley']],
 steps:['Sear mushrooms in a dry hot pan till their water evaporates and edges brown.','Add butter and garlic; cook 1 minute till fragrant.','Splash in cream, herbs, salt and pepper; simmer till glossy.','Toast the bread crisp and golden.','Pile mushrooms on top, finish with parsley.']},
{id:'grilled-cheese',name:'Ultimate Grilled Cheese',emoji:'🥪',cuisine:'Continental',meal:'Snack',time:10,diff:1,veg:true,spice:0,servings:1,
 desc:'Crisp outside, lava inside. The mayo-on-the-outside trick changes everything.',
 ing:[[2,'slices','bread'],[3,'slices','cheese'],[1,'tbsp','mayonnaise'],[1,'tbsp','butter'],[0.25,'tsp','chilli flakes']],
 steps:['Spread mayo on the outer sides of both bread slices.','Layer cheese and chilli flakes between the inner sides.','Toast in butter on low-medium, pressing gently, 2–3 minutes per side.','Rest 1 minute, slice diagonally (mandatory), pull apart slowly.']},
{id:'tomato-soup',name:'Roasted Tomato Soup',emoji:'🥣',cuisine:'Continental',meal:'Lunch',time:30,diff:1,veg:true,spice:0,servings:3,
 desc:'Velvety, slightly smoky soup that begs for a grilled cheese dip.',
 ing:[[6,'','tomato, halved'],[1,'','onion, quartered'],[6,'cloves','garlic'],[2,'tbsp','olive oil'],[1,'cup','water or stock'],[0.25,'cup','fresh cream'],[1,'tsp','sugar'],[0,'','salt, pepper, basil']],
 steps:['Roast tomato, onion and garlic with oil at 200°C for 20 minutes till charred at edges.','Blend everything smooth with water or stock.','Simmer 5 minutes with salt, pepper and sugar.','Swirl in cream, top with basil.','Serve with crusty bread for dipping.']},
{id:'choco-mug-cake',name:'Chocolate Mug Cake',emoji:'🍫',cuisine:'Continental',meal:'Dessert',time:5,diff:1,veg:true,spice:0,servings:1,
 desc:'Warm, gooey chocolate cake in a mug. Midnight craving, handled.',
 ing:[[4,'tbsp','flour (maida)'],[3,'tbsp','sugar'],[2,'tbsp','cocoa powder'],[3,'tbsp','milk'],[2,'tbsp','oil or melted butter'],[0.25,'tsp','baking powder'],[2,'tbsp','chocolate chips']],
 steps:['Whisk flour, sugar, cocoa and baking powder right in a big mug.','Stir in milk and oil till no dry pockets remain.','Fold in chocolate chips.','Microwave 70–90 seconds — the centre should still look slightly gooey.','Rest 1 minute and dig in with a spoon.']},
{id:'mango-lassi',name:'Mango Lassi',emoji:'🥭',cuisine:'Indian',meal:'Dessert',time:5,diff:1,veg:true,spice:0,servings:2,
 desc:'Thick, sunny and cold — summer in a glass.',
 ing:[[1,'cup','mango pulp'],[1,'cup','curd / yogurt, chilled'],[0.5,'cup','milk, chilled'],[2,'tbsp','sugar or honey'],[2,'','cardamom pods, crushed'],[0,'','ice and pistachio, to serve']],
 steps:['Blend mango, curd, milk, sugar and cardamom till silky.','Taste — add sugar if your mango was shy.','Pour over ice, garnish with pistachio.','Drink immediately, brain-freeze optional.']},
{id:'bread-pakoda',name:'Bread Pakoda',emoji:'🍞',cuisine:'Indian',meal:'Snack',time:20,diff:2,veg:true,spice:2,servings:4,
 desc:'Monsoon + chai + crispy besan-coated bread. Name a better trio.',
 ing:[[8,'slices','bread'],[1,'cup','besan (gram flour)'],[0.25,'cup','rice flour'],[0.5,'tsp','ajwain'],[0.5,'tsp','red chilli powder'],[0.25,'tsp','turmeric powder'],[0,'','salt, water, oil for frying']],
 steps:['Whisk besan, rice flour, spices and salt with water into a thick, coating batter.','Cut bread slices into triangles.','Dip each piece fully in batter, letting the excess drip off.','Deep-fry on medium till deep golden and crisp on both sides.','Drain on paper, serve with green chutney and chai.']}
];

const FRIDGE = ['Paneer','Potato','Tomato','Onion','Egg','Rice','Pasta','Chicken','Cheese','Milk','Flour','Dal','Spinach','Mushroom','Bread','Banana','Chocolate','Curd','Corn','Capsicum'];
const CUISINES = ['All','Indian','Italian','Chinese','Mexican','Continental','My recipes'];
const DIFF = ['','Easy','Medium','Hard'];

/* ---------- state ---------- */
const store = {
  get(k, fallback){ try{ const v = JSON.parse(localStorage.getItem('rasoi-'+k)); return v === null ? fallback : v; }catch(e){ return fallback; } },
  set(k, v){ try{ localStorage.setItem('rasoi-'+k, JSON.stringify(v)); }catch(e){} }
};
let favs = new Set(store.get('favs', []));
let mine = store.get('mine', []);
let shopping = store.get('shopping', []);        // {name, from, done}
let recent = store.get('recent', []);            // recipe ids, newest first
let cooked = store.get('cooked', {});            // id -> count
let fridgeSel = new Set();
let cuisine = 'All';
let vegOnly = false, favOnly = false, mineOnly = false;
let current = null;          // recipe open in detail sheet
let servings = 2, doneSteps = new Set(), doneIngs = new Set();
let timer = { total: 0, left: 0, id: null, running: false };

const allRecipes = () => mine.concat(RECIPES);
const byId = id => allRecipes().find(r => r.id === id);
const isMine = r => String(r.id).startsWith('mine-');

/* ---------- theme ---------- */
function applyTheme(dark){
  document.body.classList.toggle('dark', dark);
  $('#themeBtn').textContent = dark ? '☀️' : '🌙';
  store.set('dark', dark);
}
applyTheme(store.get('dark', window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches));
$('#themeBtn').addEventListener('click', () => applyTheme(!document.body.classList.contains('dark')));

/* ---------- toast ---------- */
let toastTimer = null;
function toast(msg){
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ---------- fridge matching ---------- */
function matchInfo(r){
  if (!fridgeSel.size) return null;
  const names = r.ing.map(i => i[2].toLowerCase());
  let have = 0;
  fridgeSel.forEach(f => { if (names.some(n => n.includes(f.toLowerCase()))) have++; });
  const totalIng = r.ing.filter(i => i[0] > 0).length || r.ing.length;
  const owned = r.ing.filter(i => [...fridgeSel].some(f => i[2].toLowerCase().includes(f.toLowerCase()))).length;
  return { have, picked: fridgeSel.size, pct: Math.round(owned / totalIng * 100), owned, totalIng };
}
function hasIngredient(r, key){
  return r.ing.some(i => i[2].toLowerCase().includes(key.toLowerCase()));
}

/* ---------- filtering ---------- */
function visibleRecipes(){
  const q = $('#searchInput').value.trim().toLowerCase();
  const meal = $('#mealSelect').value;
  const maxTime = Number($('#timeSelect').value);
  const sort = $('#sortSelect').value;
  let list = allRecipes().filter(r => {
    if (cuisine === 'My recipes' && !isMine(r)) return false;
    if (cuisine !== 'All' && cuisine !== 'My recipes' && r.cuisine !== cuisine) return false;
    if (meal !== 'all' && r.meal !== meal) return false;
    if (r.time > maxTime) return false;
    if (vegOnly && !r.veg) return false;
    if (favOnly && !favs.has(r.id)) return false;
    if (mineOnly && !isMine(r)) return false;
    if (q && !(r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q) ||
        r.ing.some(i => i[2].toLowerCase().includes(q)))) return false;
    return true;
  });
  const score = r => { const m = matchInfo(r); return m ? m.pct : 0; };
  if (sort === 'quick') list.sort((a,b) => a.time - b.time);
  else if (sort === 'easy') list.sort((a,b) => a.diff - b.diff || a.time - b.time);
  else if (sort === 'name') list.sort((a,b) => a.name.localeCompare(b.name));
  else list.sort((a,b) => score(b) - score(a) || a.time - b.time);
  return list;
}

/* ---------- rendering ---------- */
function spiceDots(n){ return n ? '🌶️'.repeat(n) : ''; }
function cardHTML(r, i){
  const m = matchInfo(r);
  const fav = favs.has(r.id);
  const cookedN = cooked[r.id] || 0;
  return `<article class="recipe" style="animation-delay:${Math.min(i,11)*55}ms" data-open="${esc(r.id)}" tabindex="0" role="button" aria-label="Open ${esc(r.name)}">
    <div class="recipe-top">
      <span class="plate" aria-hidden="true">${esc(r.emoji)}</span>
      <button class="fav-btn ${fav ? 'on' : ''}" type="button" data-fav="${esc(r.id)}" aria-label="${fav ? 'Remove' : 'Add'} ${esc(r.name)} ${fav ? 'from' : 'to'} favourites" aria-pressed="${fav}">${fav ? '♥' : '♡'}</button>
    </div>
    <h3>${esc(r.name)}</h3>
    <p>${esc(r.desc)}</p>
    ${m ? `<div class="match-bar"><small>You have ${m.owned} of ${m.totalIng} ingredients · ${m.pct}%</small>
      <div class="bar"><i data-w="${m.pct}"></i></div></div>` : ''}
    <div class="meta">
      <span class="tag ${r.veg ? 'veg' : 'hot'}">${r.veg ? '● Veg' : '● Non-veg'}</span>
      <span class="tag">⏱ ${r.time} min</span>
      <span class="tag">${DIFF[r.diff]}</span>
      <span class="tag">${esc(r.cuisine)}</span>
      ${r.spice ? `<span class="tag">${spiceDots(r.spice)}</span>` : ''}
      ${isMine(r) ? '<span class="tag hot">✎ Yours</span>' : ''}
    </div>
    ${cookedN ? `<span class="cooked-note">✓ Cooked ${cookedN}× by you</span>` : ''}
  </article>`;
}
function render(){
  const list = visibleRecipes();
  const grid = $('#recipeGrid');
  grid.innerHTML = list.map(cardHTML).join('');
  $('#emptyState').hidden = list.length > 0;
  $('#resultCount').textContent = list.length === 1 ? '1 recipe' : list.length + ' recipes';
  requestAnimationFrame(() => $$('.bar i', grid).forEach(b => { b.style.width = b.dataset.w + '%'; }));
  renderStats(); renderRecent(); renderShopBadge();
  const note = $('#fridgeNote');
  if (fridgeSel.size){
    const best = list.length ? list[0] : null;
    note.hidden = false;
    note.textContent = best
      ? `Best match right now: ${best.emoji} ${best.name} — you already have ${matchInfo(best).owned} of its ${matchInfo(best).totalIng} ingredients.`
      : 'No recipe uses those together — try removing one ingredient.';
  } else note.hidden = true;
  $('#fridgeClear').hidden = !fridgeSel.size;
}
function countUp(el, target){
  const from = Number(el.dataset.v || 0);
  el.dataset.v = target;
  if (from === target){ el.textContent = target; return; }
  const t0 = performance.now(), dur = 700;
  (function tick(now){
    const p = Math.min(1, (now - t0) / dur);
    el.textContent = Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}
function renderStats(){
  countUp($('#statRecipes'), allRecipes().length);
  countUp($('#statQuick'), allRecipes().filter(r => r.time <= 20).length);
  countUp($('#statFavs'), favs.size);
  countUp($('#statCooked'), Object.values(cooked).reduce((a,b) => a + b, 0));
}
function renderRecent(){
  const items = recent.map(byId).filter(Boolean).slice(0, 8);
  $('#recentSection').hidden = !items.length;
  $('#recentRow').innerHTML = items.map(r =>
    `<button class="recent-chip" type="button" data-open="${esc(r.id)}">
       <span class="plate" aria-hidden="true">${esc(r.emoji)}</span>
       <span>${esc(r.name)}<small>${r.time} min · ${esc(r.cuisine)}</small></span>
     </button>`).join('');
}
function renderShopBadge(){
  const n = shopping.filter(s => !s.done).length;
  const b = $('#shopBadge');
  b.hidden = !n; b.textContent = n;
}

/* ---------- chips ---------- */
$('#fridgeChips').innerHTML = FRIDGE.map(f =>
  `<button class="chip" type="button" data-fridge="${esc(f)}" aria-pressed="false">${esc(f)}</button>`).join('');
$('#cuisineChips').innerHTML = CUISINES.map(c =>
  `<button class="chip cuisine ${c === 'All' ? 'on' : ''}" type="button" data-cuisine="${esc(c)}" aria-pressed="${c === 'All'}">${esc(c)}</button>`).join('');

document.addEventListener('click', e => {
  const f = e.target.closest('[data-fridge]');
  if (f){
    const key = f.dataset.fridge;
    fridgeSel.has(key) ? fridgeSel.delete(key) : fridgeSel.add(key);
    f.classList.toggle('on', fridgeSel.has(key));
    f.setAttribute('aria-pressed', fridgeSel.has(key));
    render(); return;
  }
  const c = e.target.closest('[data-cuisine]');
  if (c){
    cuisine = c.dataset.cuisine;
    $$('[data-cuisine]').forEach(x => { const on = x === c; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    render(); return;
  }
  const fav = e.target.closest('[data-fav]');
  if (fav){
    e.stopPropagation();
    const id = fav.dataset.fav, r = byId(id);
    if (favs.has(id)){ favs.delete(id); toast(`Removed ${r.name} from favourites`); }
    else { favs.add(id); toast(`♥ ${r.name} saved to favourites`); }
    store.set('favs', [...favs]);
    render();
    if (current && current.id === id) renderDetail();
    return;
  }
  const open = e.target.closest('[data-open]');
  if (open) openRecipe(open.dataset.open);
});
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){
    e.preventDefault(); $('#searchInput').focus();
  }
  if (e.key === 'Escape'){ closeSheet('#detailOverlay'); closeSheet('#shopOverlay'); }
  const card = e.target.closest && e.target.closest('.recipe');
  if (card && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); openRecipe(card.dataset.open); }
});

/* ---------- filters wiring ---------- */
['searchInput','mealSelect','timeSelect','sortSelect'].forEach(id =>
  $('#' + id).addEventListener('input', render));
function wireToggle(id, get, set){
  $(id).addEventListener('click', () => {
    set(!get());
    $(id).classList.toggle('on', get());
    $(id).setAttribute('aria-pressed', get());
    render();
  });
}
wireToggle('#vegToggle', () => vegOnly, v => vegOnly = v);
wireToggle('#favToggle', () => favOnly, v => favOnly = v);
wireToggle('#mineToggle', () => mineOnly, v => mineOnly = v);
$('#fridgeClear').addEventListener('click', () => {
  fridgeSel.clear();
  $$('[data-fridge]').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed','false'); });
  render();
});
function resetFilters(){
  $('#searchInput').value = ''; $('#mealSelect').value = 'all';
  $('#timeSelect').value = '999'; $('#sortSelect').value = 'match';
  vegOnly = favOnly = mineOnly = false;
  ['#vegToggle','#favToggle','#mineToggle'].forEach(id => { $(id).classList.remove('on'); $(id).setAttribute('aria-pressed','false'); });
  cuisine = 'All';
  $$('[data-cuisine]').forEach(x => { const on = x.dataset.cuisine === 'All'; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
  $('#fridgeClear').click();
  render();
}
$('#resetFiltersBtn').addEventListener('click', resetFilters);
$('#brandHome').addEventListener('click', e => { e.preventDefault(); resetFilters(); window.scrollTo({top:0, behavior:'smooth'}); });
$('#surpriseBtn').addEventListener('click', () => {
  const pool = visibleRecipes().length ? visibleRecipes() : allRecipes();
  const pick = pool[Math.floor(Math.random() * pool.length)];
  toast(`🎲 Fate chose: ${pick.name}`);
  openRecipe(pick.id);
});

/* ---------- detail sheet ---------- */
function fmtQty(q){
  if (!q) return '';
  const frac = {0.25:'¼', 0.5:'½', 0.75:'¾', 0.33:'⅓', 0.67:'⅔'};
  const whole = Math.floor(q), rem = Math.round((q - whole) * 100) / 100;
  if (frac[rem]) return (whole ? whole : '') + frac[rem];
  return String(Math.round(q * 10) / 10);
}
function scaledIng(r){
  const k = servings / r.servings;
  return r.ing.map(i => ({ qty: i[0] ? i[0] * k : 0, unit: i[1], name: i[2] }));
}
function openRecipe(id){
  const r = byId(id);
  if (!r) return;
  current = r; servings = r.servings;
  doneSteps = new Set(); doneIngs = new Set();
  stopTimer(); timer = { total: r.time * 60, left: r.time * 60, id: null, running: false };
  recent = [id, ...recent.filter(x => x !== id)].slice(0, 8);
  store.set('recent', recent);
  renderDetail();
  $('#detailOverlay').hidden = false;
  document.body.style.overflow = 'hidden';
  $('#detailClose').focus();
  renderRecent();
}
function renderDetail(){
  const r = current;
  if (!r) return;
  const fav = favs.has(r.id);
  const ings = scaledIng(r);
  const pct = r.steps.length ? Math.round(doneSteps.size / r.steps.length * 100) : 0;
  $('#detailContent').innerHTML = `
    <div class="detail-head">
      <span class="plate" aria-hidden="true">${esc(r.emoji)}</span>
      <div>
        <h2 id="detailName">${esc(r.name)}</h2>
        <div class="meta" style="margin-top:8px">
          <span class="tag ${r.veg ? 'veg' : 'hot'}">${r.veg ? '● Veg' : '● Non-veg'}</span>
          <span class="tag">⏱ ${r.time} min</span><span class="tag">${DIFF[r.diff]}</span>
          <span class="tag">${esc(r.cuisine)} · ${esc(r.meal)}</span>
          ${r.spice ? `<span class="tag">${spiceDots(r.spice)}</span>` : ''}
        </div>
      </div>
    </div>
    <p class="detail-desc">${esc(r.desc)}</p>
    <div class="serving-row">
      <div><strong>Cooking for</strong><div class="muted">Ingredient amounts scale automatically.</div></div>
      <div class="stepper">
        <button type="button" id="servMinus" aria-label="Fewer servings">−</button>
        <strong>${servings} ${servings === 1 ? 'person' : 'people'}</strong>
        <button type="button" id="servPlus" aria-label="More servings">+</button>
      </div>
    </div>
    <h3>Ingredients <span class="muted" style="font-size:14px">— tap to tick off</span></h3>
    <ul class="ing-list">
      ${ings.map((i, idx) => {
        const have = [...fridgeSel].some(f => i.name.toLowerCase().includes(f.toLowerCase()));
        return `<li data-ing="${idx}" class="${doneIngs.has(idx) ? 'done' : ''}" tabindex="0" role="checkbox" aria-checked="${doneIngs.has(idx)}">
          <span class="box">${doneIngs.has(idx) ? '✓' : ''}</span>
          <span class="ing-name">${esc(i.name)}</span>
          ${have ? '<span class="have-tag">in your fridge</span>' : ''}
          <span class="ing-qty">${i.qty ? esc(fmtQty(i.qty) + (i.unit ? ' ' + i.unit : '')) : ''}</span>
        </li>`;
      }).join('')}
    </ul>
    <h3>Cooking mode <span class="muted" style="font-size:14px">— tap each step when done</span></h3>
    <div class="progress-line" aria-hidden="true"><i style="width:${pct}%"></i></div>
    <ol class="steps">
      ${r.steps.map((s, idx) => `<li data-step="${idx}" class="${doneSteps.has(idx) ? 'done' : ''}" tabindex="0" role="checkbox" aria-checked="${doneSteps.has(idx)}">
        <span class="num">${doneSteps.has(idx) ? '✓' : idx + 1}</span><p>${esc(s)}</p></li>`).join('')}
    </ol>
    <div class="timer-card" id="timerCard">
      <h3>⏲ Kitchen timer</h3>
      <div class="muted" style="color:rgba(253,243,226,.75)">Preset to this recipe\u2019s ${r.time} minutes</div>
      <div class="timer-display" id="timerDisplay">${fmtClock(timer.left)}</div>
      <div class="timer-bar"><i id="timerBar" style="width:${timer.total ? timer.left / timer.total * 100 : 100}%"></i></div>
      <div class="timer-btns">
        <button type="button" id="timerToggle">${timer.running ? '⏸ Pause' : '▶ Start'}</button>
        <button type="button" id="timerPlus">+1 min</button>
        <button type="button" id="timerReset">↺ Reset</button>
      </div>
    </div>
    <div class="detail-actions">
      <button class="primary" type="button" id="addShopBtn">🧺 Add missing to shopping list</button>
      <button class="ghost" type="button" id="detailFavBtn" aria-pressed="${fav}">${fav ? '♥ Favourited' : '♡ Favourite'}</button>
      <button class="ghost" type="button" id="cookedBtn">✓ I cooked this</button>
      ${isMine(r) ? '<button class="ghost danger" type="button" id="deleteMineBtn">Delete my recipe</button>' : ''}
    </div>`;
  wireDetail();
}
function wireDetail(){
  $('#servMinus').onclick = () => { if (servings > 1){ servings--; renderDetail(); } };
  $('#servPlus').onclick = () => { if (servings < 50){ servings++; renderDetail(); } };
  $$('[data-ing]').forEach(li => {
    const toggle = () => { const i = Number(li.dataset.ing); doneIngs.has(i) ? doneIngs.delete(i) : doneIngs.add(i); renderDetail(); };
    li.onclick = toggle;
    li.onkeydown = e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggle(); } };
  });
  $$('[data-step]').forEach(li => {
    const toggle = () => {
      const i = Number(li.dataset.step);
      doneSteps.has(i) ? doneSteps.delete(i) : doneSteps.add(i);
      if (doneSteps.size === current.steps.length) toast('🎉 All steps done — khana taiyaar hai!');
      renderDetail();
    };
    li.onclick = toggle;
    li.onkeydown = e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggle(); } };
  });
  $('#timerToggle').onclick = toggleTimer;
  $('#timerPlus').onclick = () => { timer.left += 60; timer.total = Math.max(timer.total, timer.left); paintTimer(); };
  $('#timerReset').onclick = () => { stopTimer(); timer.left = timer.total = current.time * 60; renderDetail(); };
  $('#detailFavBtn').onclick = () => {
    favs.has(current.id) ? favs.delete(current.id) : favs.add(current.id);
    store.set('favs', [...favs]); renderDetail(); render();
  };
  $('#cookedBtn').onclick = () => {
    cooked[current.id] = (cooked[current.id] || 0) + 1;
    store.set('cooked', cooked);
    toast(`✓ Logged! You have cooked ${current.name} ${cooked[current.id]}×`);
    render();
  };
  $('#addShopBtn').onclick = () => {
    const missing = scaledIng(current).filter(i =>
      ![...fridgeSel].some(f => i.name.toLowerCase().includes(f.toLowerCase())));
    let added = 0;
    missing.forEach(i => {
      const label = (i.qty ? fmtQty(i.qty) + (i.unit ? ' ' + i.unit : '') + ' ' : '') + i.name;
      if (!shopping.some(s => s.name.toLowerCase() === label.toLowerCase())){
        shopping.push({ name: label, from: current.name, done: false }); added++;
      }
    });
    store.set('shopping', shopping); renderShopBadge();
    toast(added ? `🧺 ${added} item${added > 1 ? 's' : ''} added to your shopping list` : 'Everything is already on your list');
  };
  const del = $('#deleteMineBtn');
  if (del) del.onclick = () => {
    mine = mine.filter(r => r.id !== current.id);
    favs.delete(current.id); recent = recent.filter(x => x !== current.id);
    store.set('mine', mine); store.set('favs', [...favs]); store.set('recent', recent);
    closeSheet('#detailOverlay'); render();
    toast('Your recipe was deleted');
  };
}
function fmtClock(sec){
  const m = Math.floor(sec / 60), s = sec % 60;
  return String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
}
function paintTimer(){
  const d = $('#timerDisplay'), b = $('#timerBar'), t = $('#timerToggle');
  if (d) d.textContent = fmtClock(timer.left);
  if (b) b.style.width = (timer.total ? timer.left / timer.total * 100 : 0) + '%';
  if (t) t.textContent = timer.running ? '⏸ Pause' : '▶ Start';
}
function stopTimer(){ if (timer.id) clearInterval(timer.id); timer.id = null; timer.running = false; }
function toggleTimer(){
  if (timer.running){ stopTimer(); paintTimer(); return; }
  if (timer.left <= 0) timer.left = timer.total;
  timer.running = true; paintTimer();
  timer.id = setInterval(() => {
    timer.left--;
    if (timer.left <= 0){
      timer.left = 0; stopTimer(); paintTimer();
      const card = $('#timerCard');
      if (card) card.classList.add('timer-done');
      toast('⏲ Time up! Check your dish.');
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      return;
    }
    paintTimer();
  }, 1000);
}
function closeSheet(sel){
  const el = $(sel);
  if (el.hidden) return;
  el.hidden = true;
  if (sel === '#detailOverlay'){ stopTimer(); current = null; }
  if ($('#detailOverlay').hidden && $('#shopOverlay').hidden) document.body.style.overflow = '';
}
$('#detailClose').addEventListener('click', () => closeSheet('#detailOverlay'));
$('#shopClose').addEventListener('click', () => closeSheet('#shopOverlay'));
['#detailOverlay','#shopOverlay'].forEach(sel =>
  $(sel).addEventListener('click', e => { if (e.target === $(sel)) closeSheet(sel); }));

/* ---------- shopping list ---------- */
function renderShop(){
  const list = $('#shopList');
  list.innerHTML = shopping.map((s, i) =>
    `<li data-shop="${i}" class="${s.done ? 'done' : ''}" tabindex="0" role="checkbox" aria-checked="${s.done}">
       <span class="box">${s.done ? '✓' : ''}</span>
       <span class="shop-name">${esc(s.name)}</span>
       <span class="shop-from">${esc(s.from || '')}</span>
     </li>`).join('');
  $('#shopEmpty').hidden = shopping.length > 0;
  $('#shopSub').textContent = shopping.length
    ? `${shopping.filter(s => !s.done).length} of ${shopping.length} still to buy. Tap an item to tick it off.`
    : 'Ingredients you added from recipes.';
  $$('[data-shop]', list).forEach(li => {
    const toggle = () => { const s = shopping[Number(li.dataset.shop)]; s.done = !s.done; store.set('shopping', shopping); renderShop(); renderShopBadge(); };
    li.onclick = toggle;
    li.onkeydown = e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggle(); } };
  });
  renderShopBadge();
}
$('#shoppingBtn').addEventListener('click', () => {
  renderShop();
  $('#shopOverlay').hidden = false;
  document.body.style.overflow = 'hidden';
  $('#shopClose').focus();
});
$('#copyShopBtn').addEventListener('click', async () => {
  if (!shopping.length){ toast('Your shopping list is empty'); return; }
  const text = '🧺 Shopping list\n' + shopping.map(s => `${s.done ? '✓' : '•'} ${s.name}`).join('\n');
  try{ await navigator.clipboard.writeText(text); toast('📋 Shopping list copied — paste it anywhere'); }
  catch(e){ toast('Copy was blocked by the browser'); }
});
$('#clearCheckedBtn').addEventListener('click', () => {
  shopping = shopping.filter(s => !s.done);
  store.set('shopping', shopping); renderShop();
});
$('#clearShopBtn').addEventListener('click', () => {
  shopping = []; store.set('shopping', shopping); renderShop();
  toast('Shopping list cleared');
});

/* ---------- add your own ---------- */
function toggleAdd(open){
  const form = $('#addForm'), btn = $('#toggleAddBtn');
  const show = open !== undefined ? open : form.hidden;
  form.hidden = !show;
  btn.textContent = show ? 'Close form' : 'Open form';
  btn.setAttribute('aria-expanded', show);
  if (show) $('#fName').focus();
}
$('#toggleAddBtn').addEventListener('click', () => toggleAdd());
$('#emptyAddBtn').addEventListener('click', () => { toggleAdd(true); $('#addForm').scrollIntoView({behavior:'smooth', block:'center'}); });
function parseIngredient(line){
  const m = line.trim().match(/^([\d]+(?:\.\d+)?(?:\/[\d]+)?)\s*(cup|cups|tbsp|tsp|g|kg|ml|l|pack|cloves|clove|slices|slice|inch)?\s+(.*)$/i);
  if (!m) return [0, '', line.trim()];
  let qty = m[1].includes('/') ? m[1].split('/').reduce((a,b) => a / b) : Number(m[1]);
  return [qty, (m[2] || '').toLowerCase(), m[3].trim()];
}
$('#addForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#fName').value.trim();
  const ingLines = $('#fIngredients').value.split('\n').map(s => s.trim()).filter(Boolean);
  const stepLines = $('#fSteps').value.split('\n').map(s => s.trim()).filter(Boolean);
  const err = $('#formError');
  if (!name || !ingLines.length || !stepLines.length){
    err.hidden = false;
    err.textContent = 'Please add a dish name, at least one ingredient and at least one step.';
    return;
  }
  err.hidden = true;
  const recipe = {
    id: 'mine-' + Date.now(),
    name, emoji: $('#fEmoji').value.trim() || '🍽️',
    cuisine: $('#fCuisine').value, meal: $('#fMeal').value,
    time: Math.max(1, Number($('#fTime').value) || 30),
    diff: {Easy:1, Medium:2, Hard:3}[$('#fDifficulty').value],
    veg: $('#fVeg').checked, spice: 1,
    servings: Math.max(1, Number($('#fServings').value) || 2),
    desc: $('#fDesc').value.trim() || 'Your own recipe, saved in this browser.',
    ing: ingLines.map(parseIngredient), steps: stepLines
  };
  mine.unshift(recipe);
  store.set('mine', mine);
  e.target.reset(); $('#fVeg').checked = true;
  toggleAdd(false);
  resetFilters();
  toast(`✎ “${name}” saved to your recipes`);
  openRecipe(recipe.id);
});

/* ---------- go ---------- */
render();
