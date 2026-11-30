const mermaid = globalThis.mermaid;

function renderMermaidDiagrams() {
  mermaid.initialize({
    startOnLoad: false,
    theme: "base",
    themeVariables: {
      primaryColor: "#ebe1d7",
      primaryTextColor: "#302923",
      primaryBorderColor: "#735d4d",
      lineColor: "#85786d",
      secondaryColor: "#f7f2ec",
      tertiaryColor: "#f7f2ec",
    },
  });

  document.querySelectorAll("pre.mermaid > code").forEach((code) => {
    const diagram = document.createElement("div");
    diagram.className = "mermaid";
    diagram.textContent = code.textContent;
    code.parentElement.replaceWith(diagram);
  });

  mermaid.run({ querySelector: ".mermaid" }).catch((error) => {
    const message = error instanceof Error ? error.message : JSON.stringify(error);
    console.error(`Mermaid render failed: ${message}`);
  });
}

if (typeof document$ !== "undefined") {
  document$.subscribe(renderMermaidDiagrams);
} else if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderMermaidDiagrams);
} else {
  renderMermaidDiagrams();
}
