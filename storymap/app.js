(() => {
  "use strict";
  const stops = window.STORYMAP_STOPS;
  const videosByStop = window.STORYMAP_VIDEOS || {};
  const $ = (id) => document.getElementById(id);
  const timeline = $("timeline-track");
  const image = $("map-image");
  const stage = $("map-stage");
  const message = $("map-message");
  let active = 0;
  let zoom = 1;
  let offsetX = 0;
  let offsetY = 0;
  let drag = null;
  let selectedMedia = "map";

  function addText(id, value) { $(id).textContent = value; }
  function addLink(parent, label, url) {
    const a = document.createElement("a");
    a.href = url;
    a.textContent = label;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    parent.append(a);
  }
  function updateTransform() { image.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${zoom})`; }
  function resetView() { zoom = 1; offsetX = 0; offsetY = 0; updateTransform(); }
  function changeZoom(factor) { zoom = Math.max(1, Math.min(6, +(zoom * factor).toFixed(2))); if (zoom === 1) { offsetX = 0; offsetY = 0; } updateTransform(); }
  function navigate(index) { location.hash = stops[Math.max(0, Math.min(stops.length - 1, index))].id; }

  function clearVideos() {
    $("video-list").querySelectorAll("video").forEach(video => {
      video.pause();
      video.removeAttribute("src");
      video.load();
    });
    $("video-list").replaceChildren();
  }
  function renderVideos() {
    clearVideos();
    const stop = stops[active];
    const entries = videosByStop[stop.id] || [];
    addText("videos-heading", `Videos: ${stop.title}`);
    addText("video-count", entries.length ? `(${entries.length})` : "");
    if (!entries.length) {
      const p = document.createElement("p");
      p.className = "video-empty";
      p.textContent = "No video with verified public-domain or CC0 reuse rights has been selected for this stop.";
      $("video-list").append(p);
      return;
    }
    entries.forEach(entry => {
      const card = document.createElement("article");
      card.className = "video-card";
      const heading = document.createElement("h3");
      heading.textContent = entry.title;
      const context = document.createElement("p");
      context.textContent = entry.context;
      const player = document.createElement("video");
      player.controls = true;
      player.preload = "none";
      player.playsInline = true;
      player.setAttribute("aria-label", entry.title);
      player.src = entry.src || `https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodeURIComponent(entry.filename)}`;
      const credit = document.createElement("p");
      credit.className = "video-credit";
      credit.textContent = `${entry.creator} · ${entry.date} · ${entry.duration} · U.S. federal public domain · No edits.`;
      const link = document.createElement("p");
      addLink(link, "Open video source and rights ↗", entry.rightsUrl || `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(entry.filename)}`);
      card.append(heading, context, player, credit, link);
      $("video-list").append(card);
    });
  }
  function selectMedia(which, focus = false) {
    selectedMedia = which;
    $("map-view").closest(".map-panel").classList.toggle("videos-active", which === "videos");
    for (const name of ["map", "videos"]) {
      const tab = $(`${name}-tab`);
      tab.setAttribute("aria-selected", String(name === which));
      tab.tabIndex = name === which ? 0 : -1;
      $(`${name}-view`).hidden = name !== which;
    }
    if (which === "videos") renderVideos();
    else clearVideos();
    if (focus) $(`${which}-tab`).focus();
  }

  function render() {
    let requested = "";
    try { requested = decodeURIComponent(location.hash.slice(1)); } catch { /* Fall back to the first stop. */ }
    const found = stops.findIndex(stop => stop.id === requested);
    active = found < 0 ? 0 : found;
    const stop = stops[active];
    const pending = Boolean(stop.map.pending);
    if (found < 0) history.replaceState(null, "", `#${stop.id}`);
    document.title = `${stop.title} | Cartography and Disease`;
    addText("story-era", `${stop.year}  /  ${stop.era}`);
    addText("story-title", stop.title);
    addText("story-deck", stop.deck);
    addText("story-event", stop.event);
    addText("story-reading", stop.reading);
    addText("story-limits", stop.limits);
    addText("story-context", stop.context);
    const expanded = $("expanded-history");
    expanded.open = false;
    const paragraphs = $("expanded-paragraphs");
    paragraphs.replaceChildren();
    (stop.expanded?.paragraphs || []).forEach(value => { const p = document.createElement("p"); p.textContent = value; paragraphs.append(p); });
    const publications = $("expanded-publications");
    publications.replaceChildren();
    (stop.expanded?.publications || []).forEach(source => { const li = document.createElement("li"); addLink(li, source.label, source.url); publications.append(li); });
    addText("event-heading", pending ? "The event or period" : "The event and the map");
    addText("reading-heading", pending ? "Spatial perspective" : "Reading this map");
    addText("sources-heading", pending ? "Sources and map search" : "Sources and map rights");
    addText("map-kind", pending ? "MAP SOURCE PENDING" : "DOCUMENTED MAP");
    addText("map-title", stop.map.title);
    addText("map-caption", stop.map.alt);
    addText("map-credit", pending ? `${stop.map.creator} · ${stop.map.rights} · Original placeholder; no historical map reproduced.` : `${stop.map.creator} · ${stop.mapDate} · ${stop.map.rights} · Image shown without edits.${stop.map.creditNote ? ` ${stop.map.creditNote}` : ""}`);
    addText("stop-position", `${active + 1} of ${stops.length}`);
    addText("video-count", (videosByStop[stop.id] || []).length ? `(${videosByStop[stop.id].length})` : "");

    const facts = $("story-facts");
    facts.replaceChildren();
    [["Place", stop.place], ["Event / period", stop.eventDate], [pending ? "Map status" : "Map date", stop.mapDate], ["Cases", stop.stats?.cases || "No verified total for this stop"], ["Deaths", stop.stats?.deaths || "No verified total for this stop"]].forEach(([name, value]) => {
      const dt = document.createElement("dt"); dt.textContent = name;
      const dd = document.createElement("dd"); dd.textContent = value;
      facts.append(dt, dd);
    });
    const sourceList = $("story-sources");
    sourceList.replaceChildren();
    stop.sources.forEach(source => { const li = document.createElement("li"); addLink(li, source.label, source.url); sourceList.append(li); });
    if (stop.stats?.source) { const li = document.createElement("li"); addLink(li, `Case and death figures: ${stop.stats.scope}`, stop.stats.source); sourceList.append(li); }
    if (stop.map.rightsSource) { const li = document.createElement("li"); addLink(li, "Exact image file and rights", stop.map.rightsSource); sourceList.append(li); }
    const source = $("map-original");
    source.href = stop.map.file;
    source.textContent = stop.map.sourceLabel || "Open source file ↗";
    source.setAttribute("aria-label", pending ? `Open research source for ${stop.title}` : `Open source file and rights for ${stop.map.title}`);
    stage.closest(".map-panel").classList.toggle("pending", pending);
    stage.tabIndex = pending ? -1 : 0;
    stage.setAttribute("aria-label", pending ? "Original map-pending placeholder; no disease geography shown" : "Pan and zoom historical map image");

    resetView();
    message.hidden = false;
    message.textContent = "Loading map image…";
    image.style.opacity = "0";
    image.alt = stop.map.alt;
    image.onload = () => { message.hidden = true; image.style.opacity = "1"; };
    image.onerror = () => {
      image.style.opacity = "0";
      message.replaceChildren(document.createTextNode("The image could not load here. "));
      addLink(message, pending ? "Open the research source ↗" : "Open the verified source file ↗", stop.map.file);
      message.hidden = false;
    };
    image.src = stop.map.image;

    [...timeline.children].forEach((button, i) => {
      button.classList.toggle("active", i === active);
      if (i === active) { button.setAttribute("aria-current", "step"); button.scrollIntoView({block:"nearest", inline:"center"}); }
      else button.removeAttribute("aria-current");
    });
    $("prev-stop").disabled = active === 0;
    $("next-stop").disabled = active === stops.length - 1;
    $("story-panel").scrollTop = 0;
    if (selectedMedia === "videos") renderVideos();
  }

  stops.forEach((stop, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "timeline-stop";
    if (stop.map.pending) button.classList.add("pending");
    button.innerHTML = `<span class="timeline-year"></span><span class="timeline-dot" aria-hidden="true"></span><span class="timeline-name"></span>`;
    button.querySelector(".timeline-year").textContent = stop.year;
    button.querySelector(".timeline-name").textContent = stop.title;
    button.setAttribute("aria-label", `${stop.year}: ${stop.title}`);
    button.addEventListener("click", () => navigate(i));
    timeline.append(button);
  });
  addText("timeline-count", `${stops.length} stops · ${stops.filter(stop => !stop.map.pending).length} maps · ${stops.filter(stop => stop.map.pending).length} map searches`);
  ["map", "videos"].forEach(name => {
    const tab = $(`${name}-tab`);
    tab.addEventListener("click", () => selectMedia(name));
    tab.addEventListener("keydown", event => {
      if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
        event.preventDefault();
        selectMedia(event.key === "ArrowLeft" || event.key === "Home" ? "map" : "videos", true);
      }
    });
  });
  $("prev-stop").addEventListener("click", () => navigate(active - 1));
  $("next-stop").addEventListener("click", () => navigate(active + 1));
  $("zoom-in").addEventListener("click", () => changeZoom(1.35));
  $("zoom-out").addEventListener("click", () => changeZoom(1 / 1.35));
  $("zoom-reset").addEventListener("click", resetView);
  $("fullscreen-map").addEventListener("click", () => {
    if (document.fullscreenElement === stage) document.exitFullscreen();
    else if (stage.requestFullscreen) stage.requestFullscreen();
  });
  document.addEventListener("fullscreenchange", () => {
    const full = document.fullscreenElement === stage;
    $("fullscreen-map").textContent = full ? "Exit full screen" : "Full screen ⛶";
    $("fullscreen-map").setAttribute("aria-label", full ? "Exit full screen" : "View map full screen");
  });
  stage.addEventListener("wheel", e => { if (stops[active].map.pending) return; e.preventDefault(); changeZoom(e.deltaY < 0 ? 1.15 : 1 / 1.15); }, {passive:false});
  stage.addEventListener("pointerdown", e => {
    if (stops[active].map.pending || e.target.closest("button, a") || zoom === 1) return;
    drag = { x:e.clientX - offsetX, y:e.clientY - offsetY };
    stage.setPointerCapture(e.pointerId);
    stage.classList.add("dragging");
  });
  stage.addEventListener("pointermove", e => { if (!drag) return; offsetX = e.clientX - drag.x; offsetY = e.clientY - drag.y; updateTransform(); });
  function endDrag() { drag = null; stage.classList.remove("dragging"); }
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  stage.addEventListener("keydown", e => {
    if (stops[active].map.pending) return;
    if (e.key === "+" || e.key === "=") { e.preventDefault(); changeZoom(1.35); }
    if (e.key === "-") { e.preventDefault(); changeZoom(1 / 1.35); }
    if (e.key === "0") { e.preventDefault(); resetView(); }
  });
  window.addEventListener("hashchange", render);
  render();
})();
