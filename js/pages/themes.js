// Visual theme definitions with bespoke, instantly recognizable cartoon SVG emblems
// designed so pre-readers (ages 3-6) know every section at a single glance.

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
      <path d="M 40 11 L 47.5 28.5 L 67 30.5 L 52 43 L 56.5 62 L 40 52 L 23.5 62 L 28 43 L 13 30.5 L 32.5 28.5 Z" fill="url(#thAllGrad)" stroke="#35234a" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="34" cy="37" r="2.7" fill="#35234a"/>
      <circle cx="46" cy="37" r="2.7" fill="#35234a"/>
      <circle cx="33" cy="36" r="0.9" fill="#ffffff"/>
      <circle cx="45" cy="36" r="0.9" fill="#ffffff"/>
      <path d="M 35 43.5 Q 40 48.5 45 43.5" fill="none" stroke="#35234a" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="19" cy="18" r="3.6" fill="#ffd43b"/>
      <circle cx="62" cy="18" r="3.2" fill="#ff6bb5"/>
      <circle cx="62" cy="61" r="3.6" fill="#4dabf7"/>
      <circle cx="18" cy="60" r="2.8" fill="#63e6be"/>
    </svg>`
  },
  {
    id: 'gabby',
    label: "Gabby's",
    fullName: "Gabby's Dollhouse",
    bg: 'linear-gradient(145deg, #ffe0f4 0%, #ead8ff 100%)',
    border: '#ff5ca8',
    glow: 'rgba(255, 92, 168, 0.44)',
    iconSvg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Authentic Tall Pastel Gabby's Cat-Ear Dollhouse -->
      <!-- Tall Roof Cat Ears -->
      <path d="M 19 28 L 16 7 L 34 19 Z" fill="#ff79be" stroke="#35234a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 21 24 L 19.5 13 L 30 20 Z" fill="#fff0f6"/>
      <path d="M 61 28 L 64 7 L 46 19 Z" fill="#ff79be" stroke="#35234a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 59 24 L 60.5 13 L 50 20 Z" fill="#fff0f6"/>
      <!-- Curved Cat-Head Attic Roof -->
      <path d="M 12 36 C 12 18 68 18 68 36 Z" fill="#ff9ed2" stroke="#35234a" stroke-width="3" stroke-linejoin="round"/>
      <!-- Cute Cat-Face Attic Window -->
      <circle cx="40" cy="27" r="6.5" fill="#fff9db" stroke="#35234a" stroke-width="2.2"/>
      <path d="M 37.5 26.5 C 37.5 24.5 40 24.5 40 26 C 40 24.5 42.5 24.5 42.5 26.5 C 42.5 28.8 40 30.5 40 30.5 C 40 30.5 37.5 28.8 37.5 26.5 Z" fill="#ff5ca8"/>
      <!-- Pastel Multi-Level House Body -->
      <rect x="16" y="36" width="48" height="36" rx="6" fill="#ffffff" stroke="#35234a" stroke-width="3"/>
      <!-- Soft Pastel Vertical Wall Panels -->
      <rect x="18" y="38" width="14" height="32" rx="3" fill="#ffd6ee"/>
      <rect x="48" y="38" width="14" height="32" rx="3" fill="#e5dbff"/>
      <!-- Scalloped Mint/Aqua Roof Awning Trim -->
      <path d="M 11 36 Q 18 42 25 36 Q 32.5 42 40 36 Q 47.5 42 55 36 Q 62 42 69 36 L 68 33 L 12 33 Z" fill="#63e6be" stroke="#35234a" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Second-Floor Pastel Windows -->
      <path d="M 21 53 L 21 46 A 4.5 4.5 0 0 1 30 46 L 30 53 Z" fill="#a5d8ff" stroke="#35234a" stroke-width="2.2"/>
      <path d="M 50 53 L 50 46 A 4.5 4.5 0 0 1 59 46 L 59 53 Z" fill="#a5d8ff" stroke="#35234a" stroke-width="2.2"/>
      <!-- Pink Arched Front Door with Cat Nose/Heart -->
      <path d="M 33 72 L 33 56 A 7 7 0 0 1 47 56 L 47 72 Z" fill="#ff6bb5" stroke="#35234a" stroke-width="2.6"/>
      <circle cx="40" cy="60" r="2.2" fill="#ffe066"/>
      <!-- Cute Side Balcony Railings -->
      <line x1="19" y1="53" x2="31" y2="53" stroke="#9b6dff" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="49" y1="53" x2="61" y2="53" stroke="#9b6dff" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'paw-patrol',
    label: 'Paw Patrol',
    fullName: 'Paw Patrol',
    bg: 'linear-gradient(145deg, #fff0c4 0%, #d4ecff 100%)',
    border: '#ff4d4f',
    glow: 'rgba(255, 77, 79, 0.42)',
    iconSvg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Authentic PAW Patrol Shield Crest -->
      <path d="M 40 6 L 70 16 L 65.5 46 C 63 60 52.5 69.5 40 75 C 27.5 69.5 17 60 14.5 46 L 10 16 Z" fill="#ffd43b" stroke="#35234a" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 40 12 L 64 20 L 60 45 C 58 56.5 49.5 64 40 68.5 C 30.5 64 22 56.5 20 45 L 16 20 Z" fill="#fa3e3e" stroke="#1c7ed6" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Top Blue Banner Accent inside Shield -->
      <path d="M 18 21 L 40 14 L 62 21 L 60 28 Q 40 22 20 28 Z" fill="#228be6"/>
      <!-- Crisp Iconic White Paw Print -->
      <path d="M 29 50 C 28 43 34 39 40 39 C 46 39 52 43 51 50 C 50 56 45 57.5 40 55.5 C 35 57.5 30 56 29 50 Z" fill="#ffffff" stroke="#35234a" stroke-width="2.3" stroke-linejoin="round"/>
      <ellipse cx="26.5" cy="38" rx="4.5" ry="5.5" transform="rotate(-18 26.5 38)" fill="#ffffff" stroke="#35234a" stroke-width="2.2"/>
      <ellipse cx="35.2" cy="30.5" rx="4.6" ry="5.8" transform="rotate(-6 35.2 30.5)" fill="#ffffff" stroke="#35234a" stroke-width="2.2"/>
      <ellipse cx="44.8" cy="30.5" rx="4.6" ry="5.8" transform="rotate(6 44.8 30.5)" fill="#ffffff" stroke="#35234a" stroke-width="2.2"/>
      <ellipse cx="53.5" cy="38" rx="4.5" ry="5.5" transform="rotate(18 53.5 38)" fill="#ffffff" stroke="#35234a" stroke-width="2.2"/>
    </svg>`
  },
  {
    id: 'danny-go',
    label: 'Danny Go!',
    fullName: 'Danny Go!',
    bg: 'linear-gradient(145deg, #c8f2ff 0%, #fff0a8 100%)',
    border: '#00a8ff',
    glow: 'rgba(0, 168, 255, 0.44)',
    iconSvg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Cheerful Smiling Danny Go! Portrait in Vibrant Badge -->
      <circle cx="40" cy="40" r="34" fill="#ffe033" stroke="#00a8ff" stroke-width="3.5"/>
      <!-- Athletic Blue Collar / Shirt Shoulders -->
      <path d="M 16 65 C 22 55 58 55 64 65 C 58 72 22 72 16 65 Z" fill="#00a8ff" stroke="#35234a" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Ears -->
      <circle cx="19" cy="40" r="5" fill="#ffd1a9" stroke="#35234a" stroke-width="2.6"/>
      <circle cx="61" cy="40" r="5" fill="#ffd1a9" stroke="#35234a" stroke-width="2.6"/>
      <!-- Friendly Face -->
      <ellipse cx="40" cy="41" rx="20" ry="19" fill="#ffd1a9" stroke="#35234a" stroke-width="3"/>
      <!-- Stylish Swept Spiky Brown Hair -->
      <path d="M 19 36 C 18 22 28 14 39 16 L 44 10 L 49 16 C 58 14 63 23 61 36 C 55 27 48 25 40 25 C 31 25 24 28 19 36 Z" fill="#6b4226" stroke="#35234a" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Iconic Bright Cyan-Blue Sporty Sunglasses -->
      <rect x="20" y="32" width="18" height="11.5" rx="4.5" fill="#00d2ff" stroke="#35234a" stroke-width="2.6"/>
      <rect x="42" y="32" width="18" height="11.5" rx="4.5" fill="#00d2ff" stroke="#35234a" stroke-width="2.6"/>
      <line x1="38" y1="36.5" x2="42" y2="36.5" stroke="#35234a" stroke-width="2.8"/>
      <!-- Crisp White Sunglasses Shine -->
      <line x1="24" y1="35.5" x2="29" y2="40" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="46" y1="35.5" x2="51" y2="40" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Big Joyful Open Grin -->
      <path d="M 31 48 Q 40 50.5 49 48 C 48.5 55.5 31.5 55.5 31 48 Z" fill="#ffffff" stroke="#35234a" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Little Action Sparkle -->
      <path d="M 66 13 L 68 18 L 73 20 L 68 22 L 66 27 L 64 22 L 59 20 L 64 18 Z" fill="#ff5ca8"/>
    </svg>`
  },
  {
    id: 'princesses',
    label: 'Princesses',
    fullName: 'Disney Princesses',
    bg: 'linear-gradient(145deg, #fff4c4 0%, #ffd8f0 100%)',
    border: '#f59f00',
    glow: 'rgba(245, 159, 0, 0.42)',
    iconSvg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Adorable Storybook Princess Portrait with Golden Tiara -->
      <circle cx="40" cy="42" r="33" fill="#fff0f8" stroke="#f59f00" stroke-width="3"/>
      <!-- Flowing Golden Princess Hair (Back) -->
      <path d="M 16 58 C 14 36 22 22 40 22 C 58 22 66 36 64 58 C 56 64 24 64 16 58 Z" fill="#ffd43b" stroke="#35234a" stroke-width="2.8"/>
      <!-- Princess Gown Shoulders & Neck -->
      <path d="M 22 69 C 24 58 56 58 58 69 C 50 74 30 74 22 69 Z" fill="#ff79be" stroke="#35234a" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="40" cy="64" r="3.2" fill="#74c0fc" stroke="#35234a" stroke-width="1.8"/>
      <!-- Sweet Face -->
      <circle cx="40" cy="44" r="16.5" fill="#ffe0c8" stroke="#35234a" stroke-width="2.8"/>
      <!-- Sweeping Princess Bangs -->
      <path d="M 23.5 41 C 25 29 36 26 42 27 C 39 34 32 39 23.5 41 Z" fill="#ffd43b" stroke="#35234a" stroke-width="2.4"/>
      <path d="M 56.5 41 C 55 29 44 26 39 27 C 42 34 48 39 56.5 41 Z" fill="#ffd43b" stroke="#35234a" stroke-width="2.4"/>
      <!-- Sparkling Golden Tiara -->
      <path d="M 26 28 L 24 16 L 34 22 L 40 10 L 46 22 L 56 16 L 54 28 Q 40 31 26 28 Z" fill="#fcc419" stroke="#35234a" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="40" cy="21" r="3" fill="#ff5ca8" stroke="#35234a" stroke-width="1.6"/>
      <!-- Expressive Eyes, Rosy Cheeks & Smile -->
      <ellipse cx="33.5" cy="45" rx="2.6" ry="3.4" fill="#35234a"/>
      <circle cx="32.7" cy="43.8" r="1" fill="#ffffff"/>
      <ellipse cx="46.5" cy="45" rx="2.6" ry="3.4" fill="#35234a"/>
      <circle cx="45.7" cy="43.8" r="1" fill="#ffffff"/>
      <ellipse cx="29" cy="49.5" rx="3.2" ry="2" fill="#ffa8d4"/>
      <ellipse cx="51" cy="49.5" rx="3.2" ry="2" fill="#ffa8d4"/>
      <path d="M 35.5 52 Q 40 56 44.5 52" fill="none" stroke="#35234a" stroke-width="2.3" stroke-linecap="round"/>
      <!-- Magic Sparkle -->
      <path d="M 65 16 L 67 21 L 72 23 L 67 25 L 65 30 L 63 25 L 58 23 L 63 21 Z" fill="#74c0fc"/>
    </svg>`
  },
  {
    id: 'bluey',
    label: 'Bluey',
    fullName: 'Bluey & Friends',
    bg: 'linear-gradient(145deg, #d4eeff 0%, #ffe8cc 100%)',
    border: '#339af0',
    glow: 'rgba(51, 154, 240, 0.44)',
    iconSvg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Authentic Bluey Heeler Portrait (touching oval eyes, light forehead stripe, tan muzzle!) -->
      <path d="M 19 30 L 17 8 L 35 22 Z" fill="#339af0" stroke="#35234a" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 22 24 L 21 14.5 L 30 21.5 Z" fill="#ffd8a8"/>
      <path d="M 61 30 L 63 8 L 45 22 Z" fill="#339af0" stroke="#35234a" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 58 24 L 59 14.5 L 50 21.5 Z" fill="#ffd8a8"/>
      <!-- Rounded-Rectangle Bluey Head -->
      <rect x="17" y="21" width="46" height="50" rx="14" fill="#74c0fc" stroke="#35234a" stroke-width="3.2"/>
      <!-- Iconic Darker Blue Side Eye Mask Patches (leaving center sky-blue stripe!) -->
      <path d="M 18.5 32 C 18.5 24 23 22.5 31 22.5 L 36 22.5 L 36 47 L 18.5 47 Z" fill="#2b6cb0"/>
      <path d="M 61.5 32 C 61.5 24 57 22.5 49 22.5 L 44 22.5 L 44 47 L 61.5 47 Z" fill="#2b6cb0"/>
      <!-- Cute Tan Pill Eyebrows -->
      <rect x="23" y="25.5" width="9.5" height="4.5" rx="2.2" fill="#ffd8a8"/>
      <rect x="47.5" y="25.5" width="9.5" height="4.5" rx="2.2" fill="#ffd8a8"/>
      <!-- Iconic Touching Big White Oval Eyes -->
      <ellipse cx="33.5" cy="40" rx="6.8" ry="8.8" fill="#ffffff" stroke="#35234a" stroke-width="2.2"/>
      <ellipse cx="46.5" cy="40" rx="6.8" ry="8.8" fill="#ffffff" stroke="#35234a" stroke-width="2.2"/>
      <ellipse cx="35" cy="40.5" rx="2.8" ry="3.5" fill="#1a1a2e"/>
      <ellipse cx="45" cy="40.5" rx="2.8" ry="3.5" fill="#1a1a2e"/>
      <circle cx="34.2" cy="39" r="1" fill="#ffffff"/>
      <circle cx="44.2" cy="39" r="1" fill="#ffffff"/>
      <!-- Warm Tan Muzzle, Dark Navy Nose & Joyful Open Smile -->
      <path d="M 18.5 52 Q 40 44.5 61.5 52 L 61.5 59 Q 61.5 69.5 48 69.5 L 32 69.5 Q 18.5 69.5 18.5 59 Z" fill="#ffd8a8" stroke="#35234a" stroke-width="2.4"/>
      <ellipse cx="40" cy="51.5" rx="7.2" ry="5" fill="#1c3b6b" stroke="#35234a" stroke-width="2"/>
      <path d="M 30 58.5 Q 40 60.5 50 58.5 C 49 66 31 66 30 58.5 Z" fill="#ff8787" stroke="#35234a" stroke-width="2.2" stroke-linejoin="round"/>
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
      <!-- Cute Sparkle Rainbow Unicorn Head -->
      <path d="M 34 26 L 40 5 L 46 26 Z" fill="#ffd43b" stroke="#35234a" stroke-width="3" stroke-linejoin="round"/>
      <line x1="36.5" y1="18" x2="43.5" y2="18" stroke="#f59f00" stroke-width="2.2"/>
      <path d="M 21 30 L 15 13 L 31 24 Z" fill="#ffffff" stroke="#35234a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 22 25 L 19 18 L 27 24 Z" fill="#ffa8d4"/>
      <path d="M 59 30 L 65 13 L 49 24 Z" fill="#ffffff" stroke="#35234a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 58 25 L 61 18 L 53 24 Z" fill="#ffa8d4"/>
      <!-- Fluffy Rainbow Mane Bangs -->
      <path d="M 21 33 C 24 20 40 20 43 29 C 35 36 26 37 21 33 Z" fill="#ff79be" stroke="#35234a" stroke-width="2.6"/>
      <path d="M 41 28 C 46 20 57 22 59 33 C 53 37 45 35 41 28 Z" fill="#b197fc" stroke="#35234a" stroke-width="2.6"/>
      <!-- Unicorn Face -->
      <ellipse cx="40" cy="49" rx="23" ry="21" fill="#ffffff" stroke="#35234a" stroke-width="3.2"/>
      <ellipse cx="40" cy="58" rx="15" ry="9.5" fill="#ffe0f0" stroke="#35234a" stroke-width="2.2"/>
      <ellipse cx="31" cy="45" rx="3.2" ry="4" fill="#35234a"/>
      <ellipse cx="49" cy="45" rx="3.2" ry="4" fill="#35234a"/>
      <circle cx="30" cy="43.5" r="1.3" fill="#ffffff"/>
      <circle cx="48" cy="43.5" r="1.3" fill="#ffffff"/>
      <path d="M 34 60 Q 40 65 46 60" fill="none" stroke="#35234a" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Side Sparkles -->
      <path d="M 11 45 L 13 49 L 17 51 L 13 53 L 11 57 L 9 53 L 5 51 L 9 49 Z" fill="#b197fc"/>
      <path d="M 69 40 L 71 44 L 75 46 L 71 48 L 69 52 L 67 48 L 63 46 L 67 44 Z" fill="#ffd43b"/>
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
      <ellipse cx="29" cy="22" rx="8.5" ry="18" transform="rotate(-10 29 22)" fill="#fff5e6" stroke="#35234a" stroke-width="3.2"/>
      <ellipse cx="29" cy="23" rx="4.2" ry="11" transform="rotate(-10 29 23)" fill="#ffa8d4"/>
      <ellipse cx="51" cy="22" rx="8.5" ry="18" transform="rotate(10 51 22)" fill="#fff5e6" stroke="#35234a" stroke-width="3.2"/>
      <ellipse cx="51" cy="23" rx="4.2" ry="11" transform="rotate(10 51 23)" fill="#ffa8d4"/>
      <!-- Round Head -->
      <ellipse cx="40" cy="51" rx="24" ry="20" fill="#fff5e6" stroke="#35234a" stroke-width="3.2"/>
      <!-- Rosy Cheeks -->
      <ellipse cx="24" cy="54" rx="5" ry="3.4" fill="#ff9ed2"/>
      <ellipse cx="56" cy="54" rx="5" ry="3.4" fill="#ff9ed2"/>
      <!-- Eyes, Pink Nose & Smile -->
      <circle cx="31" cy="48" r="3.6" fill="#35234a"/>
      <circle cx="49" cy="48" r="3.6" fill="#35234a"/>
      <circle cx="30" cy="46.5" r="1.3" fill="#ffffff"/>
      <circle cx="48" cy="46.5" r="1.3" fill="#ffffff"/>
      <polygon points="36,53 44,53 40,58" fill="#ff79be" stroke="#35234a" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 33 61 Q 36.5 65 40 60 Q 43.5 65 47 61" fill="none" stroke="#35234a" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`
  }
];
