// Measure page load performance using the Navigation Timing API
window.addEventListener("load", () => {
  const [navEntry] = performance.getEntriesByType("navigation");
  if (navEntry) {
    console.log(`DOM Content Loaded: ${Math.round(navEntry.domContentLoadedEventEnd)} ms`);
    console.log(`Total Page Load Time: ${Math.round(navEntry.loadEventEnd)} ms`);
  }

  // Log when each lazy image finishes loading
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    img.addEventListener("load", () => {
      console.log(`Lazy image loaded: ${img.alt}`);
    });
  });
});
