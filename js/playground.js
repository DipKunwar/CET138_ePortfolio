document.addEventListener("DOMContentLoaded", initCodePlayground);

function initCodePlayground() {
  const htmlEditor = document.getElementById("html-code");
  const cssEditor = document.getElementById("css-code");
  const jsEditor = document.getElementById("js-code");
  const runButton = document.getElementById("run-code");
  const resetButton = document.getElementById("reset-code");
  const previewFrame = document.getElementById("preview-frame");
  const status = document.getElementById("preview-status");

  if (!htmlEditor || !cssEditor || !jsEditor || !runButton || !resetButton || !previewFrame || !status) {
    return;
  }

  const starterCode = {
    html: `<main class="card">
  <p class="eyebrow">A tiny interactive example</p>
  <h1>Hello, world!</h1>
  <p>Change the code, then run it to see your work here.</p>
  <button id="counter" type="button">Clicked 0 times</button>
</main>`,
    css: `* {
  box-sizing: border-box;
}

body {
  display: grid;
  min-height: 100vh;
  margin: 0;
  place-items: center;
  background: #eef2ff;
  color: #242044;
  font-family: system-ui, sans-serif;
}

.card {
  width: min(90%, 28rem);
  padding: 2rem;
  border: 1px solid #d9d5fa;
  border-radius: 1rem;
  background: white;
  box-shadow: 0 1rem 2.5rem #2420441a;
}

.eyebrow {
  color: #6658e8;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
}

button {
  padding: 0.65rem 1rem;
  border: 0;
  border-radius: 0.6rem;
  background: #6658e8;
  color: white;
  font: inherit;
  cursor: pointer;
}`,
    js: `const counter = document.querySelector("#counter");
let count = 0;

counter.addEventListener("click", () => {
  count += 1;
  counter.textContent = "Clicked " + count + " times";
});`
  };

  function setStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle("preview-error", isError);
  }

  function renderPreview() {
    const javascript = jsEditor.value.replace(/<\/script/gi, "<\\/script");
    previewFrame.srcdoc = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'; object-src 'none'; base-uri 'none'">
  <style>${cssEditor.value}</style>
  <script>
    window.addEventListener("error", function (event) {
      parent.postMessage({ type: "playground-error", message: event.message || "JavaScript error" }, "*");
    });
    window.addEventListener("unhandledrejection", function (event) {
      const reason = event.reason && event.reason.message ? event.reason.message : event.reason;
      parent.postMessage({ type: "playground-error", message: String(reason || "Unhandled promise rejection") }, "*");
    });
  <\/script>
</head>
<body>
${htmlEditor.value}
<script>${javascript}<\/script>
</body>
</html>`;
    setStatus("Preview updated. JavaScript errors will appear here.");
  }

  function resetExample() {
    htmlEditor.value = starterCode.html;
    cssEditor.value = starterCode.css;
    jsEditor.value = starterCode.js;
    renderPreview();
    setStatus("Starter example restored.");
  }

  [htmlEditor, cssEditor, jsEditor].forEach((editor) => {
    editor.addEventListener("keydown", (event) => {
      if (event.key === "Tab") {
        event.preventDefault();
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        editor.setRangeText("  ", start, end, "end");
      } else if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
        event.preventDefault();
        renderPreview();
      }
    });
  });

  runButton.addEventListener("click", renderPreview);
  resetButton.addEventListener("click", resetExample);

  window.addEventListener("message", (event) => {
    if (event.source !== previewFrame.contentWindow || event.data?.type !== "playground-error") {
      return;
    }

    setStatus(`Preview error: ${event.data.message}`, true);
  });

  resetExample();
}
