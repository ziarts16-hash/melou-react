# Mélou React

Run `npm install` then `npm run dev`. Production: `npm run build` and `npm run preview`.

React JSX components render the original page structure. Existing imperative interactions and bundled Three.js are retained in public/legacy and initialized after React mounts. This is a hybrid migration, not a full React-state rewrite. Images are extracted to public/assets. Embedded fonts are not redistributed; Google Fonts substitutes are used, with system fallbacks. Checkout remains a demo. Deploy at the domain root.
