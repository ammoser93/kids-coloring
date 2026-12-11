// Visual theme definitions with bespoke colorful SVG icons so pre-readers (ages 3-6)
// can immediately recognize every coloring section without needing to read text.

export const COLORING_THEMES = [
  {
    id: 'all',
    label: 'All',
    fullName: 'All Coloring Pages',
    bg: 'linear-gradient(145deg, #fff0f8 0%, #f3e8ff 50%, #e4f4ff 100%)',
    border: '#ff6bb5',
    glow: 'rgba(255, 107, 181, 0.42)',
    iconSvg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="thAllGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ff6bb5"/>
          <stop offset="50%" stop-color="#ffd43b"/>
          <stop offset="100%" stop-color="#4dabf7"/>
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="34" fill="#ffffff" stroke="#ff6bb5" stroke-width="3.5"/>
      <path d="M 40 12 L 47 29 L 66 31 L 51 43 L 56 62 L 40 52 L 24 62 L 29 43 L 14 31 L 33 29 Z" fill="url(#thAllGrad)" stroke="#35234a" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="34" cy="37" r="2.6" fill="#35234a"/>
      <circle cx="46" cy="37" r="2.6" fill="#35234a"/>
      <path d="M 35 43 Q 40 48 45 43" fill="none" stroke="#35234a" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="20" cy="18" r="3.5" fill="#ffd43b"/>
      <circle cx="62" cy="18" r="3" fill="#ff6bb5"/>
      <circle cx="63" cy="60" r="3.5" fill="#4dabf7"/>
    </svg>`
  },
  {
    id: 'gabby',
    label: "Gabby's",
    fullName: "Gabby's Dollhouse",
    bg: 'linear-gradient(145deg, #ffe0f4 0%, #f0dcff 100%)',
    border: '#ff5ca8',
    glow: 'rgba(255, 92, 168, 0.42)',
    iconSvg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Iconic Pink Cat-Ear Dollhouse -->
      <path d="M 16 32 L 18 10 L 34 24 Z" fill="#ff79be" stroke="#35234a" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M 20 26 L 21 16 L 29 24 Z" fill="#ffe066"/>
      <path d="M 64 32 L 62 10 L 46 24 Z" fill="#ff79be" stroke="#35234a" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M 60 26 L 59 16 L 51 24 Z" fill="#ffe066"/>
      <!-- Roof & House Body -->
      <path d="M 12 34 Q 40 16 68 34 L 64 68 Q 40 72 16 68 Z" fill="#ff9ed2" stroke="#35234a" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Rainbow Roof Trim -->
      <path d="M 13 35 Q 40 20 67 35" fill="none" stroke="#a66cff" stroke-width="5" stroke-linecap="round"/>
      <path d="M 16 40 Q 40 26 64 40" fill="none" stroke="#63e6be" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Cute Cat Windows & Heart Door -->
      <circle cx="28" cy="48" r="6" fill="#fff4b8" stroke="#35234a" stroke-width="2.5"/>
      <circle cx="52" cy="48" r="6" fill="#fff4b8" stroke="#35234a" stroke-width="2.5"/>
      <path d="M 34 68 L 34 55 A 6 6 0 0 1 46 55 L 46 68 Z" fill="#9b6dff" stroke="#35234a" stroke-width="2.5"/>
      <path d="M 37 58 C 37 55 40 55 40 57 C 40 55 43 55 43 58 C 43 61 40 63 40 63 C 40 63 37 61 37 58 Z" fill="#ff5ca8"/>
      <!-- Whiskers -->
      <path d="M 8 50 L 18 52 M 8 56 L 18 56 M 72 50 L 62 52 M 72 56 L 62 56" stroke="#35234a" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'paw-patrol',
    label: 'Paw Patrol',
    fullName: 'Paw Patrol',
    bg: 'linear-gradient(145deg, #fff0c4 0%, #d8ecff 100%)',
    border: '#ff4d4f',
    glow: 'rgba(255, 77, 79, 0.4)',
    iconSvg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Iconic Red/Blue/Gold Rescue Shield with Paw Print -->
      <path d="M 40 8 L 68 18 L 64 46 C 62 60 52 69 40 74 C 28 69 18 60 16 46 L 12 18 Z" fill="#ffd43b" stroke="#35234a" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M 40 14 L 62 22 L 58.5 45 C 57 56 49 63.5 40 68 C 31 63.5 23 56 21.5 45 L 18 22 Z" fill="#ff4d4f" stroke="#228be6" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- White Paw Print -->
      <ellipse cx="40" cy="49" rx="11" ry="9" fill="#ffffff" stroke="#35234a" stroke-width="2.2"/>
      <circle cx="27" cy="36" r="4.8" fill="#ffffff" stroke="#35234a" stroke-width="2.2"/>
      <circle cx="35.5" cy="29" r="5" fill="#ffffff" stroke="#35234a" stroke-width="2.2"/>
      <circle cx="44.5" cy="29" r="5" fill="#ffffff" stroke="#35234a" stroke-width="2.2"/>
      <circle cx="53" cy="36" r="4.8" fill="#ffffff" stroke="#35234a" stroke-width="2.2"/>
    </svg>`
  },
  {
    id: 'danny-go',
    label: 'Danny Go!',
    fullName: 'Danny Go!',
    bg: 'linear-gradient(145deg, #d0f4ff 0%, #fff2b2 100%)',
    border: '#00a8ff',
    glow: 'rgba(0, 168, 255, 0.42)',
    iconSvg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Bright Badge + Signature Blue Visor Shades + Lightning Bolt -->
      <circle cx="40" cy="40" r="33" fill="#ff7a29" stroke="#35234a" stroke-width="3.5"/>
      <!-- Spiky Hair Top -->
      <path d="M 18 28 L 28 12 L 38 22 L 48 10 L 56 22 L 64 16 L 62 30 Z" fill="#5c3d2e" stroke="#35234a" stroke-width="3" stroke-linejoin="round"/>
      <!-- Iconic Electric Blue Wrap Visor Shades -->
      <path d="M 12 31 Q 40 24 68 31 L 64 46 Q 48 49 40 42 Q 32 49 16 46 Z" fill="#00d2ff" stroke="#35234a" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M 20 34 L 30 33 M 48 33 L 58 34" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <!-- Big Yellow Lightning Bolt -->
      <path d="M 44 43 L 31 58 L 41 58 L 36 73 L 52 55 L 42 55 Z" fill="#ffe033" stroke="#35234a" stroke-width="3" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: 'princesses',
    label: 'Princesses',
    fullName: 'Disney Princesses',
    bg: 'linear-gradient(145deg, #fff4c4 0%, #ffd8f0 100%)',
    border: '#f59f00',
    glow: 'rgba(245, 159, 0, 0.4)',
    iconSvg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Sparkling Royal Princess Tiara -->
      <path d="M 12 56 L 8 28 L 26 42 L 40 16 L 54 42 L 72 28 L 68 56 Q 40 65 12 56 Z" fill="#ffd43b" stroke="#35234a" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M 14 55 Q 40 62 66 55 L 68 63 Q 40 71 12 63 Z" fill="#fcc419" stroke="#35234a" stroke-width="3" stroke-linejoin="round"/>
      <!-- Crown Pearls -->
      <circle cx="8" cy="25" r="4.5" fill="#fff0f6" stroke="#35234a" stroke-width="2.5"/>
      <circle cx="40" cy="13" r="5.5" fill="#74c0fc" stroke="#35234a" stroke-width="2.5"/>
      <circle cx="72" cy="25" r="4.5" fill="#fff0f6" stroke="#35234a" stroke-width="2.5"/>
      <!-- Center Pink Heart Gem -->
      <path d="M 33 43 C 33 38 39 37 40 41 C 41 37 47 38 47 43 C 47 48 40 53 40 53 C 40 53 33 48 33 43 Z" fill="#ff5ca8" stroke="#35234a" stroke-width="2.3"/>
      <!-- Side Aqua Gems -->
      <circle cx="24" cy="50" r="3.5" fill="#63e6be" stroke="#35234a" stroke-width="2"/>
      <circle cx="56" cy="50" r="3.5" fill="#63e6be" stroke="#35234a" stroke-width="2"/>
    </svg>`
  },
  {
    id: 'bluey',
    label: 'Bluey',
    fullName: 'Bluey & Friends',
    bg: 'linear-gradient(145deg, #d4eeff 0%, #ffe8cc 100%)',
    border: '#339af0',
    glow: 'rgba(51, 154, 240, 0.42)',
    iconSvg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Adorable Blue Heeler Pup Head -->
      <path d="M 19 30 L 17 9 L 35 23 Z" fill="#339af0" stroke="#35234a" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M 22 24 L 21 15 L 30 22 Z" fill="#ffd8a8"/>
      <path d="M 61 30 L 63 9 L 45 23 Z" fill="#339af0" stroke="#35234a" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M 58 24 L 59 15 L 50 22 Z" fill="#ffd8a8"/>
      <!-- Rounded Square Dog Head -->
      <rect x="17" y="22" width="46" height="48" rx="14" fill="#74c0fc" stroke="#35234a" stroke-width="3.5"/>
      <!-- Iconic Darker Blue Eye Patches -->
      <rect x="18.5" y="25" width="18" height="22" rx="8" fill="#228be6"/>
      <rect x="43.5" y="25" width="18" height="22" rx="8" fill="#228be6"/>
      <!-- Cute Tan Eyebrows -->
      <rect x="23" y="26" width="9" height="4.5" rx="2.2" fill="#ffd8a8"/>
      <rect x="48" y="26" width="9" height="4.5" rx="2.2" fill="#ffd8a8"/>
      <!-- Big Oval Eyes -->
      <ellipse cx="32" cy="40" rx="6" ry="8" fill="#ffffff" stroke="#35234a" stroke-width="2.2"/>
      <ellipse cx="48" cy="40" rx="6" ry="8" fill="#ffffff" stroke="#35234a" stroke-width="2.2"/>
      <circle cx="33" cy="40" r="2.8" fill="#35234a"/>
      <circle cx="47" cy="40" r="2.8" fill="#35234a"/>
      <!-- Tan Muzzle, Nose & Big Smile -->
      <path d="M 19 52 Q 40 44 61 52 L 61 58 Q 61 68 48 68 L 32 68 Q 19 68 19 58 Z" fill="#ffd8a8" stroke="#35234a" stroke-width="2.5"/>
      <ellipse cx="40" cy="52" rx="7" ry="5" fill="#1c3b6b" stroke="#35234a" stroke-width="2"/>
      <path d="M 31 60 Q 40 66 49 60" fill="none" stroke="#35234a" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'fairytale',
    label: 'Fairytale',
    fullName: 'Fairytale & Magic',
    bg: 'linear-gradient(145deg, #f3dcff 0%, #ffdcf4 100%)',
    border: '#9b6dff',
    glow: 'rgba(155, 109, 255, 0.42)',
    iconSvg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Cute Sparkle Unicorn Head -->
      <path d="M 34 26 L 40 6 L 46 26 Z" fill="#ffd43b" stroke="#35234a" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 22 30 L 16 14 L 31 24 Z" fill="#ffffff" stroke="#35234a" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 58 30 L 64 14 L 49 24 Z" fill="#ffffff" stroke="#35234a" stroke-width="3.2" stroke-linejoin="round"/>
      <!-- Rainbow Mane Puff -->
      <path d="M 22 32 C 26 20 54 20 58 32 C 52 38 28 38 22 32 Z" fill="#ff79be" stroke="#35234a" stroke-width="3"/>
      <!-- Unicorn Face -->
      <ellipse cx="40" cy="48" rx="23" ry="21" fill="#ffffff" stroke="#35234a" stroke-width="3.5"/>
      <ellipse cx="40" cy="57" rx="15" ry="10" fill="#ffe0f0" stroke="#35234a" stroke-width="2.4"/>
      <circle cx="31" cy="44" r="3.4" fill="#35234a"/>
      <circle cx="49" cy="44" r="3.4" fill="#35234a"/>
      <circle cx="30" cy="42.5" r="1.2" fill="#ffffff"/>
      <circle cx="48" cy="42.5" r="1.2" fill="#ffffff"/>
      <path d="M 34 59 Q 40 64 46 59" fill="none" stroke="#35234a" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Side Sparkles -->
      <circle cx="13" cy="48" r="3.5" fill="#b197fc"/>
      <circle cx="67" cy="44" r="3.5" fill="#ffd43b"/>
    </svg>`
  },
  {
    id: 'animals',
    label: 'Animals',
    fullName: 'Cute Animals',
    bg: 'linear-gradient(145deg, #d8f8e0 0%, #fff2cc 100%)',
    border: '#40c057',
    glow: 'rgba(64, 192, 87, 0.38)',
    iconSvg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Adorable Fluffy Bunny Face -->
      <ellipse cx="29" cy="22" rx="8.5" ry="18" transform="rotate(-10 29 22)" fill="#fff5e6" stroke="#35234a" stroke-width="3.5"/>
      <ellipse cx="29" cy="23" rx="4.2" ry="11" transform="rotate(-10 29 23)" fill="#ffa8d4"/>
      <ellipse cx="51" cy="22" rx="8.5" ry="18" transform="rotate(10 51 22)" fill="#fff5e6" stroke="#35234a" stroke-width="3.5"/>
      <ellipse cx="51" cy="23" rx="4.2" ry="11" transform="rotate(10 51 23)" fill="#ffa8d4"/>
      <!-- Round Head -->
      <ellipse cx="40" cy="51" rx="24" ry="20" fill="#fff5e6" stroke="#35234a" stroke-width="3.5"/>
      <!-- Rosy Cheeks -->
      <ellipse cx="24" cy="54" rx="5" ry="3.4" fill="#ff9ed2"/>
      <ellipse cx="56" cy="54" rx="5" ry="3.4" fill="#ff9ed2"/>
      <!-- Eyes, Pink Nose & Smile -->
      <circle cx="31" cy="48" r="3.5" fill="#35234a"/>
      <circle cx="49" cy="48" r="3.5" fill="#35234a"/>
      <circle cx="30" cy="46.5" r="1.2" fill="#ffffff"/>
      <circle cx="48" cy="46.5" r="1.2" fill="#ffffff"/>
      <polygon points="36,53 44,53 40,58" fill="#ff79be" stroke="#35234a" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 33 61 Q 36.5 65 40 60 Q 43.5 65 47 61" fill="none" stroke="#35234a" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`
  }
];
