document.addEventListener("DOMContentLoaded", () => {
  const opts = { actions: false, renderer: "svg" };
  document.querySelectorAll("[data-spec]").forEach(el => {
    const spec = el.getAttribute("data-spec");
    vegaEmbed(el, spec, opts).catch(err => {
      console.error("Could not render", spec, err);
      el.innerHTML = '<div class="fallback" style="padding:20px;color:#385c80;text-align:center;border:1px dashed #ccc;border-radius:8px;">Chart unavailable. Please serve via a local server (e.g. <code>python -m http.server</code>).</div>';
    });
  });
});
