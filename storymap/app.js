(() => {
  "use strict";
  const stops = window.STORYMAP_STOPS;
  const videosByStop = window.STORYMAP_VIDEOS || {};
  const imagesByStop = window.STORYMAP_IMAGES || {};
  const datasetsByStop = window.STORYMAP_DATASETS || {};
  const geographyByStop = window.STORYMAP_GEOGRAPHY || {};
  const mediaNames = ["references", "map", "images", "videos", "data", "visualizations"];
  const comparableCountStops = new Set(["polio-1916", "ebola-1976", "sars-2003", "yemen-cholera-2017", "covid-2020", "dengue-2024"]);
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
  let selectedMedia = "references";

  function addText(id, value) { $(id).textContent = value; }
  function addLink(parent, label, url) {
    const a = document.createElement("a");
    a.href = url;
    a.textContent = label;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    parent.append(a);
  }
  function figureSources(stop) {
    if (stop.stats?.sources?.length) return stop.stats.sources;
    const hasFigure = /\d/.test(stop.stats?.cases || "") || /\d/.test(stop.stats?.deaths || "");
    return stop.stats?.source ? [{label: `${hasFigure ? "Case and death figures" : "Evidence for count status"}: ${stop.stats.scope}`, url: stop.stats.source}] : [];
  }
  const parseCount = value => /^([\d,]+)/.test(value || "") ? Number(value.match(/^([\d,]+)/)[1].replaceAll(",", "")) : NaN;
  function hasVisualization(stop) {
    return comparableCountStops.has(stop.id) && Number.isFinite(parseCount(stop.stats?.cases)) && Number.isFinite(parseCount(stop.stats?.deaths));
  }
  function referenceGroups(stop) {
    return [
      ["Geography and historical epidemiology", geographyByStop[stop.id]?.scholarship || []],
      ["Historical and scientific literature", [...stop.sources, ...(stop.expanded?.publications || [])]],
      ["Geography education and interpretation", geographyByStop[stop.id]?.context || []],
      ["Figures and media rights", [
        ...figureSources(stop),
        ...(!stop.map.pending ? [{label:`Map: ${stop.map.title} (${stop.map.rights})`,url:stop.map.rightsSource || stop.map.file}] : []),
        ...(imagesByStop[stop.id] || []).map(entry => ({label:`Image: ${entry.title} (${entry.rights})`,url:entry.file || `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(entry.filename)}`})),
        ...(videosByStop[stop.id] || []).map(entry => ({label:`Video: ${entry.title}`,url:entry.rightsUrl || `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(entry.filename)}`}))
      ]],
      ["Related external datasets", (datasetsByStop[stop.id] || []).map(entry => ({label:entry.title, url:entry.url}))]
    ];
  }
  function updateTabCounts(stop) {
    const referenceUrls = new Set(referenceGroups(stop).flatMap(([, entries]) => entries.map(entry => entry?.url).filter(Boolean)));
    const counts = {
      map: stop.map.pending ? 0 : 1,
      image: (imagesByStop[stop.id] || []).length,
      video: (videosByStop[stop.id] || []).length,
      data: 1 + (datasetsByStop[stop.id] || []).length,
      visualizations: hasVisualization(stop) ? 1 : 0,
      references: referenceUrls.size
    };
    Object.entries(counts).forEach(([name, count]) => addText(`${name}-count`, `(${count})`));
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
  function heading(parent, value) {
    const h = document.createElement("h3");
    h.textContent = value;
    parent.append(h);
  }
  function note(parent, value) {
    const p = document.createElement("p");
    p.textContent = value;
    parent.append(p);
  }
  function detail(parent, label, value) {
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value || "Not reported for this stop";
    parent.append(dt, dd);
  }
  function renderImages() {
    const stop = stops[active];
    const list = $("image-list");
    list.replaceChildren();
    addText("images-heading", `Images: ${stop.title}`);
    const entries = imagesByStop[stop.id] || [];
    if (!entries.length) {
      note(list, "No image with verified public-domain or CC0 reuse rights has been selected for this stop.");
      return;
    }
    entries.forEach(entry => {
      const figure = document.createElement("figure");
      figure.className = "image-card";
      const img = document.createElement("img");
      img.loading = "lazy";
      img.alt = entry.alt;
      img.src = entry.image;
      const caption = document.createElement("figcaption");
      heading(caption, entry.title);
      note(caption, `${entry.kind} · ${entry.context}`);
      note(caption, `${entry.creator} · ${entry.date} · ${entry.rights} · No edits.`);
      const link = document.createElement("p");
      addLink(link, "Open exact image and rights ↗", entry.file || `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(entry.filename)}`);
      caption.append(link);
      img.onerror = () => {
        img.remove();
        const fallback = document.createElement("p");
        fallback.textContent = "The image could not load here. Open the exact file below.";
        figure.prepend(fallback);
      };
      figure.append(img, caption);
      list.append(figure);
    });
  }
  function renderData() {
    const stop = stops[active];
    const list = $("data-list");
    list.replaceChildren();
    addText("data-heading", `Data and metadata: ${stop.title}`);
    heading(list, "Reported figures");
    const figures = document.createElement("dl");
    figures.className = "metadata-list";
    detail(figures, "Cases", stop.stats?.cases || "No verified total for this stop");
    detail(figures, "Deaths", stop.stats?.deaths || "No verified total for this stop");
    detail(figures, "Geographic and time scope", stop.stats?.scope || "No sourced aggregate figure for this stop");
    list.append(figures);
    if (figureSources(stop).length) figureSources(stop).forEach(entry => { const p = document.createElement("p"); addLink(p, `${entry.label} ↗`, entry.url); list.append(p); });
    else note(list, "This stop does not describe a counted outbreak.");
    heading(list, "Stop metadata");
    const metadata = document.createElement("dl");
    metadata.className = "metadata-list";
    detail(metadata, "Place", stop.place);
    detail(metadata, "Event or period", stop.eventDate);
    detail(metadata, "Map record", stop.map.pending ? "No eligible map image selected" : stop.map.title);
    if (!stop.map.pending) {
      detail(metadata, "Map date", stop.mapDate);
      detail(metadata, "Map creator", stop.map.creator);
      detail(metadata, "Map rights", stop.map.rights);
    }
    list.append(metadata);
    if (!stop.map.pending) { const p = document.createElement("p"); addLink(p, "Exact map file and rights ↗", stop.map.rightsSource || stop.map.file); list.append(p); }
    const datasets = datasetsByStop[stop.id] || [];
    if (datasets.length) {
      heading(list, "Related external datasets");
      note(list, "These links provide context or material for further analysis. They are not the source of the reported figures above.");
      datasets.forEach(entry => {
        const card = document.createElement("section");
        card.className = "dataset-card";
        heading(card, entry.title);
        const fields = document.createElement("dl");
        fields.className = "metadata-list";
        [["Publisher", entry.publisher], ["Measure", entry.measure], ["Coverage", entry.coverage], ["Resolution", entry.resolution], ["Update", entry.updated], ["Reuse terms", entry.rights]].forEach(([label, value]) => detail(fields, label, value));
        card.append(fields);
        note(card, entry.note);
        const p = document.createElement("p"); addLink(p, "Open dataset and metadata ↗", entry.url); card.append(p);
        list.append(card);
      });
    }
    note(list, "The StoryMap links to these sources but does not download or incorporate their data. Event dates and map dates may differ.");
  }
  function renderVisualizations() {
    const stop = stops[active];
    const list = $("visualizations-list");
    list.replaceChildren();
    addText("visualizations-heading", `Visualizations: ${stop.title}`);
    const cases = parseCount(stop.stats?.cases);
    const deaths = parseCount(stop.stats?.deaths);
    if (!hasVisualization(stop)) {
      note(list, "No comparable case-and-death count graphic has been prepared for this stop. Historical estimates, different geographies, and incomplete records need individual treatment.");
      const datasets = datasetsByStop[stop.id] || [];
      if (datasets.length) { const p = document.createElement("p"); addLink(p, "View related data and metadata ↗", datasets[0].url); list.append(p); }
      return;
    }
    heading(list, "Reported cases and deaths");
    note(list, stop.stats.scope);
    const chart = document.createElement("div");
    chart.className = "count-chart";
    chart.setAttribute("role", "img");
    chart.setAttribute("aria-label", `${stop.stats.cases}; ${stop.stats.deaths}. ${stop.stats.scope}`);
    [["Cases", cases, stop.stats.cases], ["Deaths", deaths, stop.stats.deaths]].forEach(([label, count, fullLabel]) => {
      const row = document.createElement("div");
      row.className = "count-row";
      const name = document.createElement("strong"); name.textContent = label;
      const value = document.createElement("span"); value.textContent = fullLabel;
      const track = document.createElement("div"); track.className = "count-track";
      const bar = document.createElement("div"); bar.className = label === "Cases" ? "count-bar cases" : "count-bar deaths";
      bar.style.width = `${Math.max(0.2, 100 * count / Math.max(cases, deaths))}%`;
      track.append(bar);
      row.append(name, value, track);
      chart.append(row);
    });
    list.append(chart);
    note(list, "Bar lengths share a linear scale within this stop. Case and death classifications follow the linked source; do not compare bar lengths across stops. This graphic does not calculate a case-fatality rate.");
    const p = document.createElement("p"); addLink(p, "Source for the reported figures ↗", stop.stats.source); list.append(p);
  }
  function renderReferences() {
    const stop = stops[active];
    const list = $("references-list");
    list.replaceChildren();
    addText("references-heading", `References: ${stop.title}`);
    const seen = new Set();
    function group(title, entries) {
      const unique = entries.filter(entry => entry?.url && !seen.has(entry.url) && (seen.add(entry.url), true));
      if (!unique.length) return;
      heading(list, title);
      const ul = document.createElement("ul");
      unique.forEach(entry => { const li = document.createElement("li"); addLink(li, entry.label, entry.url); ul.append(li); });
      list.append(ul);
    }
    referenceGroups(stop).forEach(([title, entries]) => {
      group(title, entries);
      if (title === "Geography and historical epidemiology" && geographyByStop[stop.id]?.focus) {
        note(list, geographyByStop[stop.id].focus);
      }
    });
    const p = document.createElement("p");
    addLink(p, "Full project bibliography and rights ledger ↗", "https://github.com/jltobias/JupyterLite-Cartography-and-Disease-StoryMaps/blob/main/REFERENCES.md");
    list.append(p);
  }
  function selectMedia(which, focus = false) {
    selectedMedia = which;
    $("map-view").closest(".map-panel").classList.toggle("videos-active", which !== "map");
    for (const name of mediaNames) {
      const tab = $(`${name}-tab`);
      tab.setAttribute("aria-selected", String(name === which));
      tab.tabIndex = name === which ? 0 : -1;
      $(`${name}-view`).hidden = name !== which;
    }
    if (which === "videos") renderVideos(); else clearVideos();
    if (which === "images") renderImages();
    if (which === "data") renderData();
    if (which === "visualizations") renderVisualizations();
    if (which === "references") renderReferences();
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
    updateTabCounts(stop);

    const facts = $("story-facts");
    facts.replaceChildren();
    [["Place", stop.place], ["Event / period", stop.eventDate], ["Cases", stop.stats?.cases || "No verified total for this stop"], ["Deaths", stop.stats?.deaths || "No verified total for this stop"]].forEach(([name, value]) => {
      const dt = document.createElement("dt"); dt.textContent = name;
      const dd = document.createElement("dd"); dd.textContent = value;
      facts.append(dt, dd);
    });
    const sourceList = $("story-sources");
    sourceList.replaceChildren();
    stop.sources.forEach(source => { const li = document.createElement("li"); addLink(li, source.label, source.url); sourceList.append(li); });
    figureSources(stop).forEach(entry => { const li = document.createElement("li"); addLink(li, entry.label, entry.url); sourceList.append(li); });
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
    if (selectedMedia === "images") renderImages();
    if (selectedMedia === "data") renderData();
    if (selectedMedia === "visualizations") renderVisualizations();
    if (selectedMedia === "references") renderReferences();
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
  mediaNames.forEach(name => {
    const tab = $(`${name}-tab`);
    tab.addEventListener("click", () => selectMedia(name));
    tab.addEventListener("keydown", event => {
      if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
        event.preventDefault();
        const index = mediaNames.indexOf(name);
        const next = event.key === "Home" ? 0 : event.key === "End" ? mediaNames.length - 1 : (index + (event.key === "ArrowLeft" ? -1 : 1) + mediaNames.length) % mediaNames.length;
        selectMedia(mediaNames[next], true);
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
