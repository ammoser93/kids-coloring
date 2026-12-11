// Modular registry of all 140 hand-crafted SVG coloring pages across 7 visual pre-reader themes
import { COLORING_THEMES } from './pages/themes.js';
import { GABBY_PAGES } from './pages/gabby.js';
import { PAW_PATROL_PAGES } from './pages/pawPatrol.js';
import { DANNY_GO_PAGES } from './pages/dannyGo.js';
import { PRINCESS_PAGES } from './pages/princesses.js';
import { BLUEY_PAGES } from './pages/bluey.js';
import { FAIRYTALE_PAGES } from './pages/fairytale.js';
import { ANIMAL_PAGES } from './pages/animals.js';

export { COLORING_THEMES };

export const COLORING_PAGES = [
  ...GABBY_PAGES,
  ...PAW_PATROL_PAGES,
  ...DANNY_GO_PAGES,
  ...PRINCESS_PAGES,
  ...BLUEY_PAGES,
  ...FAIRYTALE_PAGES,
  ...ANIMAL_PAGES
];
