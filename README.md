# My-First-Angular-Project

# API: PokéAPI
 - Documentation: https://pokeapi.co/docs/v2
 - Example Request: https://pokeapi.co/api/v2/pokemon?limit=20

I chose Option A HttpClient and an Observable because my service already keeps its data in a writable signal so I was able to request the data by using HttpClient and set the same signal when it arrives.

### Why local changes disappear on refresh
The methods add, edit and remove only change the signal in memory and are never actually sent to the API. So when the page reloads the application starts completely fresh and loadPokemon() fetches the original data from PokeAPI again which replaces the local changes.


## Lazy Loading

### Before 
#### Initial chunk files
main-XVJY4TKH.js 
styles-5INURTSO.css

### After
#### Initial chunk files
chunk-UG2S44FY.js
chunk-Z5Z5RQPU.js
main-M5323PAL.js
styles-5INURTSO.css

#### Lazy chunk files
chunk-SFY2ENBV.js
chunk-54PUP7A2.js

### What changed: 
I converted every route except the landing page loadComponent with a dynamic import(), so now the detail and form page have their own lazy chunks that only load the first time a user actually visits them. The landing page will stay eager because it is the first thing every user sees when loading up the page.

## Lifecycle
It threw an error, because id is an input.required() and Angular has not set the input values yet when the constructor runs.

Clicking the back browser back button, the pokemon button and the Add Button all caused ngOnDestroy to run. This means that the router destroys a component when the user leaves it and creates a new instance when the user returns to it, instead of keeping the old page alive.

## localStorage

I stored the ids and name of the Pokemon that the user saves and also the last searched term of the user. Passwords should never be stored in localStorage, because any script on the page could read it.

## Angular Material

**Primary Color:** `#EE1515`

I choose this red because it's the red of the PokeBall and that fits the theme very well.

### Components

| Component | Where it is used |
|---|---|
| matButton, matIconButton | Pokemon form (Add Pokemon/Cancel), Navbar, Expand |
| mat-toolbar | Navbar | 
| mat-icon | Navbar lock/unlock button |
| mat-progress-bar | Shows before Pokemon are loading |
| mat-card | Pokemon list item | 
| mat-chip-set | Pokemon types |
|---|---|

### Paginator

I used client-side because my app load the full Pokemon list once and then adds, edits, removes and searches Pokemon locally.

### Responsive navigation

<img width="1919" height="914" alt="image" src="https://github.com/user-attachments/assets/5ab0ec06-b510-44f1-b175-9d0ec639953c" />

<img width="493" height="841" alt="image" src="https://github.com/user-attachments/assets/926f50a2-2a54-4abb-a98a-83c5079d243c" />

