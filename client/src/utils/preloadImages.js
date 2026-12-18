// Pictures requested in this page load, kept so the browser holds on to them
const requested = new Map();

// Fetches each picture once, when the browser has nothing more urgent to do
export const preloadWhenIdle = (sources) => {
  // Safari has no requestIdleCallback
  const whenIdle = window.requestIdleCallback || ((task) => setTimeout(task, 200));

  whenIdle(
    () => {
      sources.forEach((src) => {
        if (!src || requested.has(src)) return;
        const image = new Image();
        image.src = src;
        requested.set(src, image);
      });
    },
    { timeout: 2000 }
  );
};
