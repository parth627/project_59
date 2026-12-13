// Runs actually done, keyed "YYYY-MM-DD", one file per year (2026.js, 2027.js, …).
// Every year file in this folder is merged automatically — just add the file.
const years = import.meta.glob(["./*.js", "!./index.js"], { eager: true, import: "default" });

export const LOG = Object.assign({}, ...Object.keys(years).sort().map((file) => years[file]));
