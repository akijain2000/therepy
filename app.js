import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";

mermaid.initialize({
  startOnLoad: true,
  theme: "base",
  securityLevel: "loose",
  themeVariables: {
    primaryColor: "#ffffff",
    primaryTextColor: "#1d1b19",
    primaryBorderColor: "#355944",
    lineColor: "#355944",
    secondaryColor: "#f6f0e7",
    tertiaryColor: "#fffaf2",
    fontFamily: '"IBM Plex Sans", sans-serif',
  },
  flowchart: {
    curve: "basis",
    htmlLabels: true,
    useMaxWidth: true,
  },
});
