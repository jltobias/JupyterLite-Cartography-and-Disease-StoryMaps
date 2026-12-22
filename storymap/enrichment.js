/* Exact image rights and dated outbreak figures checked through 2026-12-11. See REFERENCES.md. */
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

  addStats("marseille-plague-1720", "No reliable citywide case count", "About 50,000 deaths estimated", "Marseille, first wave through December 1720; retrospective demographic estimate, excluding other Provençal communities and the 1722 recurrence", "https://www.persee.fr/doc/acths_0000-0001_2002_act_125_3_4819");
  addStats("leptospirosis-nicaragua-1995", "No confirmed total; 2,259 residents evaluated for nonmalarial fever", "15 pulmonary-hemorrhage deaths among evaluated residents", "Achuapa and El Sauce, León Department, October 1995; syndrome investigation, with leptospirosis evidence in 26 of 51 studied case patients", "https://doi.org/10.1086/314424");
  addStats("cholera-second-1832", "No defensible pandemic-wide count", "No defensible pandemic-wide count", "Second cholera pandemic, 1826–1837; Brigham's city reports do not provide a complete global register", "https://doi.org/10.1371/journal.pone.0072498");
  addStats("hamburg-cholera-1892", "16,956 reported cases", "8,605 reported deaths", "Hamburg, August 16–November 12, 1892; counts in an 1895 Public Health Reports summary; other historical tallies differ", "https://stacks.cdc.gov/view/cdc/71478/cdc_71478_DS1.pdf#page=15");
  addStats("third-plague-hong-kong-1894", "No verified 1894 citywide total", "No verified 1894 citywide total", "Hong Kong, 1894; later global third-pandemic estimates must not be applied to this local outbreak", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10565080/");
  addStats("cholera-seventh-1961", "No defensible cumulative pandemic total", "No defensible cumulative pandemic total", "Seventh cholera pandemic beginning in 1961; later regional outbreaks have distinct reporting windows", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5137724/");

  addStats("varicella-new-york-1914-1926", "95,994 reported cases", "No period-wide death total verified", "New York City, 1914–1926; thirteen years of reported chickenpox cases, not one outbreak", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2131599/");
  addStats("haiti-cholera-2010", "About 820,000 reported cases", "9,792 reported deaths", "Haiti, October 2010–February 2019; WHO retrospective total, separate from the 2022 outbreak", "https://www.who.int/emergencies/disease-outbreak-news/item/2022-DON415");
  addStats("chikungunya-reunion-2005", "About 266,000 symptomatic cases (estimated)", "254 death certificates mentioning chikungunya", "Réunion Island, March 2005–June 2006; deaths refer to 2006 certificates and do not establish causation in each case", "https://www.ecdc.europa.eu/sites/default/files/media/en/publications/Publications/0812_SUR_Annual_Epidemiological_Report_2008.pdf#page=230");
  addStats("scarlet-fever-england-2014", "19,206 notifications (2016 alone)", "No comparable 2014–2016 death total verified", "England, calendar year 2016 for notifications; the stop covers the 2014–2016 resurgence", "https://doi.org/10.1016/S1473-3099(17)30693-X");
  addStats("nodding-syndrome-uganda-2012", "1,687 estimated probable cases (March 2013)", "No reliable comparable death total", "Children aged 5–18 in Kitgum, Lamwo, and Pader districts, northern Uganda; survey prevalence from a modified case definition, not cumulative incidence", "https://www.cdc.gov/mmwr/preview/mmwrhtml/mm6328a2.htm");
  addStats("trachoma-kentucky-1912", "1,280 diagnosed among 18,016 examined", "No survey death count reported", "Selected school and other examinees in 23 Kentucky counties; survey published March 1915, not a statewide or cumulative outbreak total", "https://stacks.cdc.gov/view/cdc/67554/cdc_67554_DS1.pdf#page=1");
  addStats("sleeping-sickness-uganda-1900", "No complete epidemic case count", "About 250,000 historically estimated", "Busoga region and northern Lake Victoria shore, Uganda, 1900–1920; retrospective estimate, not recorded deaths", "https://wwwnc.cdc.gov/eid/article/10/4/02-0626_article");
  addStats("hantavirus-four-corners-1993", "48 U.S. HPS cases in 1993 (revised national series)", "27 U.S. fatal cases in 1993 (revised national series)", "United States, calendar year 1993; national surveillance context for the Four Corners cluster, not a regional outbreak total", "https://stacks.cdc.gov/view/cdc/46617/cdc_46617_DS1.pdf#page=1");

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
  addStats("marburg-laboratories-1967", "31 cases across Germany and Yugoslavia", "7 deaths across Germany and Yugoslavia", "Combined 1967 laboratory outbreaks; 25 primary and 6 secondary cases", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3497034/");
  addStats("lassa-recognition-1969", "3 nurses in the first recognized Nigerian cluster", "2 deaths among those 3 nurses", "Lassa and Jos, Nigeria, January-February 1969; separate U.S. laboratory infection excluded", "https://stacks.cdc.gov/view/cdc/798/cdc_798_DS1.pdf#page=1");
  addStats("rift-valley-fever-egypt-1977", "About 18,000 officially reported clinical cases", "598 officially reported deaths", "Egypt, September-December 1977 human epidemic; distinct from a retrospective estimate of up to 200,000 illnesses", "https://stacks.cdc.gov/view/cdc/58394/cdc_58394_DS1.pdf#page=148");
  addStats("san-francisco-plague-1900", "121 retrospectively tallied cases", "118 retrospectively tallied deaths", "San Francisco, March 1900-February 1904, first epidemic; a 1940 federal account instead reports 113 deaths", "https://stacks.cdc.gov/view/cdc/7576/cdc_7576_DS1.pdf#page=19");
  addStats("h5n1-hong-kong-1997", "18 confirmed human cases", "6 human deaths", "Hong Kong, 1997 human H5N1 outbreak; animal cases and later waves excluded", "https://www.cdc.gov/bird-flu/avian-timeline/1960-1999.html");
  addStats("mers-recognition-2012", "2 laboratory-confirmed cases; 11 probable separately", "2 deaths among confirmed cases", "Retrospectively identified Jordan hospital cluster, April 2012; separate from the Saudi discovery and not a global total", "https://www.who.int/publications/m/item/who-mers-global-summary-of-novel-coronavirus-infection-as-of-8-may-2013");
  addStats("hondius-hantavirus-2026", "13 ship-linked cases", "3 deaths", "M/V Hondius Andes virus outbreak, April-June 2026; WHO July final count; later classification 12 confirmed and 1 probable", "https://www.who.int/news-room/speeches/item/who-director-general-s-opening-remarks-at-the-media-briefing---2-july-2026");
  addStats("russian-typhus-1918", "25-30 million historical estimate (1918-1921)", "2-3 million retrospective estimate (1918-1922)", "Russia and emerging Soviet territories; estimates use different date windows and incomplete wartime reporting", "https://www.cambridge.org/core/journals/medical-history/article/typhus-and-its-control-in-russia-18701940/0AF993E555D30A9F8DCD864F4DDD4344");
  addStats("influenza-1968", "No reliable global case count", "About 1 million estimated worldwide", "Global estimate for the 1968 pandemic", "https://archive.cdc.gov/www_cdc_gov/flu/pandemic-resources/pandemic-timeline-1930-and-beyond.htm");
  addStats("screwworm-1972", "90,000 confirmed livestock cases (Texas)", "No verified comparable animal death total", "Texas, calendar year 1972; other U.S. states and Mexico excluded", "https://www.nal.usda.gov/exhibits/speccoll/exhibits/show/stop-screwworms--selections-fr/1970-1975");
  addStats("smallpox-eradication-1970s", "No single programme-wide case total", "No single programme-wide death total", "Worldwide, intensified programme 1967–1980; WHO's 1967 baseline estimate is a separate historical measure, not a cumulative programme total", "https://www.who.int/news/item/17-05-2010-statue-commemorates-smallpox-eradication");
  addStats("legionnaires-philadelphia-1976", "221 reported illnesses", "34 reported deaths", "July 1976 Philadelphia convention-associated outbreak; CDC retrospective count of illnesses reported across Pennsylvania", "https://www.cdc.gov/museum/online/story-of-cdc/legionnaires/index.html");
  addStats("ebola-1976", "602 reported (two outbreaks)", "431 reported (two outbreaks)", "1976: Sudan 284/151 and Zaire 318/280; cases/deaths", "https://www.cdc.gov/mmwr/volumes/65/su/su6503a2.htm");
  addStats("sars-2003", "8,096 probable worldwide", "774 worldwide", "WHO cumulative probable cases, November 2002–July 2003", "https://www.who.int/publications/m/item/summary-of-probable-sars-cases-with-onset-of-illness-from-1-November-2002-to-31-July-2003");
  addStats("h1n1-2009", "60.8 million estimated (U.S.)", "12,469 estimated (U.S.)", "United States, 12 April 2009–10 April 2010; modeled estimates", "https://archive.cdc.gov/www_cdc_gov/flu/pandemic-resources/2009-h1n1-pandemic.html");
  addStats("ebola-west-africa-2014", "More than 28,600 infected", "11,325 deaths", "West Africa epidemic, 2014–2016; WHO final overview", "https://www.who.int/emergencies/situations/ebola-outbreak-2014-2016-West-Africa");
  addStats("yemen-cholera-2017", "2,484,979 suspected", "3,852 related deaths", "Yemen second wave, 27 April 2017–December 2020", "https://applications.emro.who.int/docs/WHOEMCSR314E-eng.pdf");
  addStats("covid-2020", "21,294,845 confirmed worldwide", "761,779 confirmed worldwide", "WHO weekly report dated 21 August 2020; figures refer to 17 August and differ from the map date", "https://www.who.int/docs/default-source/coronaviruse/weekly-updates/wou-21082020.pdf#page=1");
  addStats("dengue-2024", "14,434,584 reported worldwide", "11,201 reported worldwide", "WHO revised global reports for calendar year 2024", "https://www.who.int/publications/i/item/who-wer10052-665-678");
  addStats("measles-2026", "7,828 confirmed (U.S.)", "17 measles-associated deaths", "United States, 2026 year to date as of 10 December; preliminary CDC reports", "https://www.cdc.gov/measles/data-research/");

  addStats("seaman-1798", "No reliable citywide case total", "718 recorded deaths", "New York City yellow fever epidemic, 1795; municipal death records", "https://www.nyc.gov/assets/doh/downloads/pdf/history/chronology-1966centennial.pdf#page=4");
  addStats("lea-1850", "No reliable citywide case total", "5,969 official deaths", "Cincinnati cholera epidemic, 1849; retrospective historical study", "https://muse.jhu.edu/pub/272/article/624904");
  addStats("black-death-1347", "No reliable case total", "About 50 million estimated in Europe", "Europe, 1347–1353; not a global death estimate for the entire mapped region", "https://ourworldindata.org/historical-pandemics");
  addStats("cocoliztli-1545", "No reliable case total", "5–15 million estimated deaths", "Present-day Mexico, 1545–1548; historical demographic estimate, not a verified pathogen-specific count", "https://wwwnc.cdc.gov/eid/article/8/4/01-0175_article");
  addStats("measles-1971-1975", "180,723 reported cases", "177 registered deaths", "United States, sum of CDC annual case and death counts for 1971–1975; distinct from the map's state death-to-case ratios", "https://stacks.cdc.gov/view/cdc/253001/cdc_253001_DS1.pdf#page=455");
  addStats("rabies-china-1981", "7,037 reported human cases", "No separately verified 1981 death total", "Mainland China, calendar year 1981; annual surveillance peak", "https://doi.org/10.1371/journal.pntd.0004874");
  addStats("polio-1988-2023", "About 350,000 annual wild-polio cases (1988); 12 (2023)", "No comparable global death total", "Worldwide endpoint comparison; annual wild-poliovirus cases, not a cumulative 1988–2023 total", "https://polioeradication.org/about-polio/");
  addStats("hiv-aids-1981", "92.0 million ever acquired HIV (estimated)", "44.2 million AIDS-related deaths (estimated)", "Worldwide cumulative estimates since epidemic began, through 2025; infections predate 1981 recognition", "https://www.unaids.org/sites/default/files/2026-11/20261124_Global_HIV_Factsheet.pdf#page=1");
  addStats("zika-2015", "534,553 suspected; 177,614 confirmed local cases", "18 reported deaths among Zika cases", "Americas, cumulative 2015–2016 as of 29 December 2016; excludes 5,278 imported cases and deaths linked to GBS or congenital syndrome", "https://www.paho.org/sites/default/files/2019-04/Zika-Annual-Report-Dec-2015-2016.pdf#page=51");
  addStats("mpox-2022", "83,943 laboratory-confirmed cases", "75 reported deaths", "Global WHO reports, calendar year 2022, all reported clades; does not include the separate 2024 emergency", "https://iris.who.int/bitstream/handle/10665/375585/9789240082977-eng.pdf#page=35");
  addStats("russian-flu-1889", "No reliable global case total", "Published estimates vary: about 1–4 million", "Worldwide 1889–1894 pandemic; very uncertain modeled and historical death estimates", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9222826/");
  byId["russian-flu-1889"].stats.sources = [
    {label:"Historical review citing a one-million global estimate",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9222826/"},
    {label:"Our World in Data four-million estimate and methods",url:"https://ourworldindata.org/historical-pandemics"}
  ];
  byId["new-orleans-1853"].stats.cases = "About 27,143 treated cases (period estimate)";
  byId["new-orleans-1853"].stats.deaths = "7,849 recorded; about 9,000 estimated";
  byId["new-orleans-1853"].stats.scope = "New Orleans, 1853; case estimate extrapolated from physicians' reports; archival and later death estimates differ";
  byId["new-orleans-1853"].stats.sources = [
    {label:"1854 medical account estimating treated cases",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10444248/"},
    {label:"City Archives recorded annual yellow-fever deaths",url:"https://nolacityarchives.org/2025/12/03/yellow-fever-in-new-orleans/"},
    {label:"CDC later epidemic-death estimate",url:"https://wwwnc.cdc.gov/eid/article/24/5/17-1609_article"}
  ];

  addStats("athens-430-bce", "No defensible aggregate count", "No defensible aggregate count", "Athens, 430–426 BCE; narrative sources do not support a citywide case or death total", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7118959/");
  addStats("antonine-165", "No defensible empire-wide count", "No defensible empire-wide count", "Roman Empire, 165–180 CE; retrospective pathogen and mortality estimates are contested", "https://doi.org/10.1017/S1047759422000290");
  addStats("justinian-541", "No defensible first-wave count", "No defensible first-wave count", "Mediterranean and western Eurasia, 541–549 CE; sparse records cannot support a single regional total", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6926030/");
  addStats("japan-smallpox-735", "No verified national case total", "About 1–1.5 million deaths estimated", "Japan, 735–737 CE; inferred from population loss and rice-loan records, not a recorded death count; highly uncertain", "https://www.jstage.jst.go.jp/article/antibiotics/78/2/78_94/_pdf/-char/en");
  byId["japan-smallpox-735"].stats.sources = [
    {label:"Historical smallpox review giving the numerical estimate",url:"https://www.jstage.jst.go.jp/article/antibiotics/78/2/78_94/_pdf/-char/en"},
    {label:"Critical review of the one-third-population inference",url:"https://ora.ox.ac.uk/objects/uuid:d83a5e76-3c41-473f-a580-ba2d4bc63860/files/sm039k7896"}
  ];
  addStats("acre-intestinal-disease-1200s", "Not a counted outbreak", "Not a counted outbreak", "Crusader Acre; parasite evidence comes from sampled latrines, not a citywide surveillance series", "https://doi.org/10.1016/j.jas.2007.11.017");
  addStats("sweating-sickness-1485", "No comparable count across waves", "No comparable count across waves", "England and Europe, separate outbreaks from 1485–1551; no single continuous epidemic total", "https://www.nejm.org/doi/full/10.1056/nejm199702203360812");
  addStats("mexico-smallpox-1520", "No smallpox-specific case total", "5–8 million deaths historically estimated", "Present-day Mexico, 1519–1520; retrospective demographic estimate attributed to the epidemic, not a recorded or pathogen-confirmed count", "https://wwwnc.cdc.gov/eid/article/8/4/01-0175_article");
  byId["mexico-smallpox-1520"].stats.sources = [
    {label:"Historical review estimating 1519–1520 mortality",url:"https://wwwnc.cdc.gov/eid/article/8/4/01-0175_article"},
    {label:"Review of colonial-era demographic and disease uncertainty",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8808746/"}
  ];
  addStats("arrieta-bari-1692", "No verified local case total", "No verified local death total", "Bari plague and cordons, 1690–1694; the linked work maps containment rather than a complete case register", "https://books.google.co.uk/books?id=0ORiAAAAcAAJ");
  addStats("cholera-first-1817", "No defensible pandemic-wide count", "No defensible pandemic-wide count", "First cholera pandemic, 1817–1824; incomplete reporting across the affected regions", "https://iris.who.int/bitstream/10665/44700/1/9789241564366_eng.pdf");
  addStats("tuberculosis-1901", "No infection count; mortality map only", "No verified map-wide death count", "Washington, D.C., year ended 30 June 1901; plotted fatal cases do not establish a complete outbreak total", "https://michmemories.org/index.php/records/map-city-washington-showing-location-fatal-cases-consumption-year-ended-june-30-1901");
  addStats("malaria-1934", "Not applicable — risk assessment map", "Not applicable — risk assessment map", "Continental United States, 1934–1935; classified malarious areas, not one defined outbreak", "https://achh.army.mil/history/book-wwii-malaria-chapteriii/");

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
