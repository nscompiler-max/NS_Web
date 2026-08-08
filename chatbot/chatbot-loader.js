(function () {
  const loaderScript = document.currentScript;
  const loaderDir = loaderScript ? loaderScript.src.replace(/\/[^/]*$/, '/') : '';
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = loaderDir + 'chatbot.css';
  document.head.appendChild(css);

  const core = document.createElement('script');
  core.src = loaderDir + 'chatbot-core.js';
  document.body.appendChild(core);
})();
