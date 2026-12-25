// Runs before first paint (layout.tsx) so a dark visitor never sees a light flash. Plain module: a "use client" file would hand the server a reference, not this string.
export const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;
