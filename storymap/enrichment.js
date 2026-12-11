/* Exact image rights and dated outbreak figures checked 2026-12-04. See REFERENCES.md. */
(() => {
  const byId = Object.fromEntries(window.STORYMAP_STOPS.map(stop => [stop.id, stop]));
  const addMap = (id, date, title, creator, filename, uploadPath, rights, alt, reading, limits) => {
    const stop = byId[id];
    const file = `https://commons.wikimedia.org/wiki/File:${filename}`;
    stop.mapDate = date;
    stop.map = {
      title, creator, image: `https://upload.wikimedia.org/wikipedia/commons/${uploadPath[0]}/${uploadPath}/${filename}`,
      file, rights, rightsSource: file, sourceLabel: "Open exact image and rights ↗", alt
    };
    stop.reading = reading;
    stop.limits = limits;
  };
  const addStats = (id, cases, deaths, scope, source) => {
    byId[id].stats = {cases, deaths, scope, source};
  };

  addMap("sars-2003", "28 March 2003", "Spread of SARS from the Metropole Hotel", "U.S. Central Intelligence Agency Cartography Center", "Portrait_of_a_superspreader_-_spread_of_SARS_from_the_Metropole_Hotel_in_Hong_Kong_as_of_28_March_2003_LOC_2004629165.jpg", "0e", "Public domain U.S. government work", "A 2003 diagram maps SARS transmission linked to the Metropole Hotel in Hong Kong as of 28 March.", "Follow the links from the Hong Kong hotel to reported destinations. These are traced connections in an early cluster, not all SARS cases worldwide.", "This is a 28 March 2003 snapshot of a particular transmission chain. Later global totals below cover a much longer period and cannot be read from the map.");
  addMap("ebola-west-africa-2014", "17 December 2014 snapshot", "West African Ebola situation map", "U.S. Centers for Disease Control and Prevention", "2014_West_Africa_Ebola_virus_outbreak_situation_map.jpg", "f3", "Public domain U.S. government work", "CDC map showing the geographic distribution of the Ebola epidemic in Guinea, Liberia, and Sierra Leone as of 17 December 2014.", "Compare the three neighboring countries and their affected areas in this dated CDC situation map. The border does not stop transmission.", "The map shows 17 December 2014, while the figures below summarize the epidemic through 2016. It cannot depict later spread or final totals.");
  addMap("zika-2015", "13 April 2016 snapshot", "Active Zika transmission", "U.S. Centers for Disease Control and Prevention", "CDC_map_of_active_Zika_virus_transmission.jpg", "ba", "Public domain U.S. government work", "CDC world map of areas with active Zika virus transmission as of 13 April 2016.", "Read the colored areas as places classified by CDC as having active transmission on 13 April 2016, not a count of infections or pregnancy outcomes.", "Country or territory coloring masks local differences. The snapshot does not show individual cases, deaths, or the full 2015–2016 epidemic.");
  addMap("covid-2020", "20 August 2020 snapshot", "COVID-19 case data by country", "Covid19DataBot", "Covid19DataBot-Case-Data-World.svg", "20", "CC0 1.0", "A world choropleth of COVID-19 case data by country, last updated 20 August 2020.", "Compare country shading as a dated example of rapid pandemic cartography. Consult the map legend for its measure and classification.", "This is an August 2020 snapshot, not a live dashboard or a 2026 picture. Testing and reporting differed among countries; country totals conceal within-country variation.");

  addStats("london-plague-1665", "No reliable case count", "About 100,000 estimated (London, 1665)", "London, 1665; mortality bills recorded 68,956 plague deaths", "https://www.londonmuseum.org.uk/collections/v/object-119092/londons-dreadful-visitation/");
  addStats("philadelphia-1793", "No reliable case count", "About 5,000 (Philadelphia, 1793)", "Philadelphia, summer 1793; historical estimate", "https://wwwnc.cdc.gov/eid/article/24/5/17-1609_article");
  addStats("new-orleans-1853", "No reliable case count", "About 9,000 (New Orleans, 1853)", "New Orleans, 1853 epidemic; historical estimate", "https://wwwnc.cdc.gov/eid/article/24/5/17-1609_article");
  addStats("snow-1854", "No complete infection count", "616 fatal attacks (Soho, 1854)", "Broad Street/Golden Square outbreak, Snow's Table I; map symbols are a subset", "https://upload.wikimedia.org/wikipedia/commons/6/67/On_the_mode_of_communication_of_cholera_%28IA_b28985266%29.pdf#page=63");
  addStats("polio-1916", "9,216 notified (NYC, to 17 Oct)", "2,373 (NYC, to 17 Oct)", "New York City, reported through 17 October 1916", "https://stacks.cdc.gov/view/cdc/67681/cdc_67681_DS1.pdf#page=18");
  addStats("influenza-1918", "About 500 million estimated worldwide", "At least 50 million estimated worldwide", "Global estimates for the 1918–1919 pandemic", "https://archive.cdc.gov/www_cdc_gov/flu/pandemic-resources/1918-commemoration/1918-pandemic-history.htm");
  addStats("influenza-1957", "No reliable global case count", "About 1.1 million estimated worldwide", "Global estimate for the 1957–1958 pandemic", "https://archive.cdc.gov/www_cdc_gov/flu/pandemic-resources/1957-1958-pandemic.html");
  addStats("influenza-1968", "No reliable global case count", "About 1 million estimated worldwide", "Global estimate for the 1968 pandemic", "https://archive.cdc.gov/www_cdc_gov/flu/pandemic-resources/pandemic-timeline-1930-and-beyond.htm");
  addStats("ebola-1976", "602 reported (two outbreaks)", "431 reported (two outbreaks)", "1976: Sudan 284/151 and Zaire 318/280; cases/deaths", "https://www.cdc.gov/mmwr/volumes/65/su/su6503a2.htm");
  addStats("sars-2003", "8,096 probable worldwide", "774 worldwide", "WHO cumulative probable cases, November 2002–July 2003", "https://www.who.int/publications/m/item/summary-of-probable-sars-cases-with-onset-of-illness-from-1-November-2002-to-31-July-2003");
  addStats("h1n1-2009", "60.8 million estimated (U.S.)", "12,469 estimated (U.S.)", "United States, 12 April 2009–10 April 2010; modeled estimates", "https://archive.cdc.gov/www_cdc_gov/flu/pandemic-resources/2009-h1n1-pandemic.html");
  addStats("ebola-west-africa-2014", "More than 28,600 infected", "11,325 deaths", "West Africa epidemic, 2014–2016; WHO final overview", "https://www.who.int/emergencies/situations/ebola-outbreak-2014-2016-West-Africa");
  addStats("yemen-cholera-2017", "2,484,979 suspected", "3,852 related deaths", "Yemen second wave, 27 April 2017–December 2020", "https://applications.emro.who.int/docs/WHOEMCSR314E-eng.pdf");
  addStats("covid-2020", "21,294,845 confirmed worldwide", "761,779 confirmed worldwide", "WHO weekly report dated 21 August 2020; figures refer to 17 August and differ from the map date", "https://www.who.int/docs/default-source/coronaviruse/weekly-updates/wou-21082020.pdf#page=1");
  addStats("dengue-2024", "14,434,584 reported worldwide", "11,201 reported worldwide", "WHO revised global reports for calendar year 2024", "https://www.who.int/publications/i/item/who-wer10052-665-678");
  addStats("measles-2026", "6,039 confirmed (U.S.)", "No comparable total published", "United States, 2026 year to date as of 24 November; refresh before reuse", "https://www.cdc.gov/measles/data-research/");

  byId["philadelphia-1793"].sources.push(
    {label:"Jeanne E. Abrams, NLM historical account of Philadelphia yellow fever and political response (2026)",url:"https://circulatingnow.nlm.nih.gov/2026/07/09/contesting-disease-post-revolutionary-politics-and-the-1793-yellow-fever-outbreak/"},
    {label:"NLM, Politics of Yellow Fever in Alexander Hamilton's America",url:"https://www.nlm.nih.gov/exhibition/politicsofyellowfever/index.html"}
  );
  byId["influenza-1918"].sources.push(
    {label:"U.S. Army Surgeon-General's Office, Medical Department in the World War, vol. 9 (period military records)",url:"https://resource.nlm.nih.gov/14120390RX9"},
    {label:"E. Thomas Ewing, NLM guide to 1918 Army influenza tables and charts (2024)",url:"https://circulatingnow.nlm.nih.gov/2024/11/08/revealing-data-american-soldiers-and-the-1918-influenza-epidemic/"}
  );

  ["hippocrates-400-bce", "ragusa-1377", "jenner-1796", "polio-vaccine-1955", "measles-vaccine-1963"].forEach(id => {
    byId[id].stats = {cases:"Not applicable — not an outbreak", deaths:"Not applicable — not an outbreak"};
  });
})();
