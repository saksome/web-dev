# Experiment 11: Website Performance Optimization

Implements:
1. **HTTP Caching** (`Cache-Control` headers in `server.js` and `netlify.toml`)
2. **CSS & JS Minification** (`clean-css-cli` and `terser` outputting to `dist/`)
3. **Lazy Loading of Images** (`loading="lazy"` and `decoding="async"` in `src/index.html`)

## Setup & Run
```bash
npm install
npm start
```
Open `http://localhost:3000` and inspect Network requests and Cache headers in Chrome DevTools.
