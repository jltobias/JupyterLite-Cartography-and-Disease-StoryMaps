# Timeline integrity review

Reviewed December 11, 2026. This baseline review covers the 67 StoryMap stops then present, their narrative and literature modules, geographic readings, event figures, media metadata, and the timeline's major historical gaps. A December 22 addition is noted below; the current StoryMap has 68 stops. The [source register](REFERENCES.md) contains the stop-level citations. A linked paper or archival item is evidence for a claim only within its stated place, period, and measure; it does not grant image rights.

**December 22 update:** [Flood-associated leptospirosis in Nicaragua, 1995](storymap/index.html#leptospirosis-nicaragua-1995) was added as stop 68. The [published field investigation](https://doi.org/10.1086/314424) evaluated 2,259 people with nonmalarial fever and recorded 15 pulmonary-hemorrhage deaths in the investigated population; 26 of 51 studied case patients had evidence of acute leptospirosis. These are different measures. Neither the fever count nor the pulmonary-hemorrhage death count is a complete laboratory-confirmed leptospirosis total. The [CDC's initial report](https://www.cdc.gov/mmwr/PDF/wk/mm4444.pdf#page=17) used interim counts. The stop adds a sourced narrative, four research links, two geographic readings, a scoped Data entry, and an original map placeholder. The inventory and release-check counts below remain the December 11 audit snapshot.

## Method and scope

The local JavaScript modules were loaded in StoryMap order and checked for unique IDs, chronological sorting keys, narratives, statistics, geography readings, image and map metadata, and source URLs. High-impact historical claims and new stop candidates were compared with period records, public-health agencies, and scholarly studies. An automated structural check does not constitute independent full-text peer review of every linked paper or an item-by-item live check of every external URL. The local browser preview was unavailable during this review, so visual layout and keyboard behavior still require a browser pass.

## Findings and corrections

- **Chronology:** Five supported gaps were added: [Marseille plague, 1720–1722](storymap/index.html#marseille-plague-1720), [second cholera pandemic and Brigham's 1832 map](storymap/index.html#cholera-second-1832), [Hamburg cholera, 1892](storymap/index.html#hamburg-cholera-1892), [Hong Kong plague, 1894](storymap/index.html#third-plague-hong-kong-1894), and [seventh cholera pandemic, beginning 1961](storymap/index.html#cholera-seventh-1961). These add a city-and-region plague comparison, two distinct waves of cholera cartography, a water-filtration comparison, and the Asian starting point of the third plague pandemic. Each has a core narrative, several publications, a geography reading, a scoped figure statement, and explicit map limits.
- **Figures:** The Marseille estimate is for city deaths in the first 1720 wave, excluding the later recurrence and the rest of Provence. The Hamburg figure is a dated count in one [1895 report](https://stacks.cdc.gov/view/cdc/71478/cdc_71478_DS1.pdf#page=15); historical case totals differ. The other three new stops have no defensible whole-event total. A missing figure is labeled as such instead of silently converting annual burden, a local series, or a model into a pandemic total.
- **Visual evidence:** Thirteen stops have map images; 54 use the original map-pending graphic. A map's creation or update date may differ from the event date. The existing 1976 Ebola stop explicitly labels its 2010 retrospective map; the 2020 COVID stop labels its August 2020 snapshot. The five new stops use placeholders while exact image rights and mapped measures are unresolved.
- **Attribution:** The References tab now follows an image item's exact source link when present. This corrects two CDC PHIL photographs that were incorrectly linked as Wikimedia Commons files. No new third-party image or map was imported.
- **Current surveillance:** The U.S. measles stop's December 10, 2026 count of 7,828 reported cases was checked against the [CDC's dated surveillance page](https://www.cdc.gov/measles/data-research/). It is a changing surveillance figure and needs an update date in any later reuse.

## Next candidate stops

These are evidence-backed omissions, prioritized for a later editorial pass. A candidate needs a defined event, a credible spatial question, source-specific figures, and cleared visual rights before promotion.

| Priority | Candidate | Why it adds something distinct | Starting evidence |
| --- | --- | --- | --- |
| High | 1878 lower Mississippi Valley yellow fever | Regional river and rail diffusion beyond the existing 1793 Philadelphia and 1853 New Orleans city outbreaks; historical estimates vary by geography. | [CDC historical review](https://wwwnc.cdc.gov/eid/article/24/5/17-1609_article); [WHO historical table](https://iris.who.int/bitstream/handle/10665/64455/WHO_EPI_GEN_98.11.pdf#page=63) |
| High | 1993 Milwaukee cryptosporidiosis | Very large, well-studied water-treatment failure with a clear metropolitan service area; 403,000 illnesses are survey-estimated, not laboratory-confirmed cases. | [MacKenzie et al., outbreak investigation](https://doi.org/10.1056/NEJM199407213310304); [CDC retrospective review](https://wwwnc.cdc.gov/eid/article/3/1/97-0106_article) |
| Medium | 1991 cholera return to the Americas | A separate seventh-pandemic regional introduction and Peru-to-continent sequence, distinct from the 1961 origin and 2010 Haiti outbreak. | [WHO 1991 report](https://iris.who.int/bitstream/10665/170778/1/EB89_1992-REC-1_eng.pdf#page=79) |
| Medium | 2012–2013 multistate fungal meningitis | A pharmaceutical-distribution network and CDC investigation, rather than naturally spreading meningococcal disease. Its reported count changed during follow-up. | [CDC retrospective account](https://archive.cdc.gov/www_cdc_gov/media/releases/2015/a0430-meningitis-outbreak.html); [existing map lead](REFERENCES.md#2012-multistate-fungal-meningitis-cdc-map-lead) |
| Research | Third-century Plague of Cyprian | Major Roman-era gap, but dates, geographic reach, and diagnosis are debated; do not assign a pathogen or toll without careful source review. | [Journal of Roman Archaeology reassessment](https://www.cambridge.org/core/journals/journal-of-roman-archaeology/article/plague-of-cyprian-a-revised-view-of-the-origin-and-spread-of-a-3rdc-ce-pandemic/4DD870D473D3DDB1DF0328CE2C7E3280) |

## Product risks and release checks

The final local checks loaded the StoryMap scripts in the same order as `storymap/index.html`: **67 unique stops**, **67 statistic records**, **67 geography entries**, and **at least three linked publications per stop**. All 13 displayed maps have a title, image URL, exact source link, rights text, and alternative text. The four per-stop bibliography tables cover their intended stop sets; the figure ledger covers all 49 stops with numeric figures. All inspected stop source URLs use HTTPS, local Markdown file links resolve, `git diff --check` passes, and the local StoryMap page returned HTTP 200.

1. **Evidence tiers:** Keep historical testimony, archaeological or genomic confirmation, surveillance counts, modeled burden, and retrospective maps labeled as different kinds of evidence. Ancient pathogen hypotheses and cocoliztli attribution must remain qualified.
2. **Numerators and geography:** A city count, a regional estimate, and a global pandemic total cannot be swapped. The StoryMap's Data tab should always preserve geography, period, case definition, reporting date, and source for a number.
3. **Images and maps:** A source page, public-domain historical original, or open-access article does not automatically clear its scanned file or third-party basemap. Verify exact-file rights and the content of the legend before replacing any placeholder.
4. **Reliability:** Recheck dated surveillance figures and URLs before publication; then inspect the deployed layout, tab counts, scrolling, captions, and keyboard navigation in a browser. The local module-load check and source audit do not replace that visual pass.

## Stop-by-stop structural inventory

The table below is generated from the same JavaScript modules that populate the StoryMap. “Map” means an actual displayed map rather than the original placeholder. “Sources” counts distinct linked URLs across a stop's base, expanded, and geography records; it is a linkage check, not a claim that every source fully supports every sentence.

| Date | Stop | Map | Reported figure | Source links |
| --- | --- | --- | --- | ---: |
| 430–426 BCE | [The Plague of Athens](storymap/index.html#athens-430-bce) | Pending | Scoped absence | 6 |
| c. 400 BCE | [Airs, waters, and places](storymap/index.html#hippocrates-400-bce) | Pending | Scoped absence | 5 |
| 165–180 CE | [The Antonine epidemic](storymap/index.html#antonine-165) | Pending | Scoped absence | 4 |
| 541–549 CE | [Justinianic plague](storymap/index.html#justinian-541) | Pending | Scoped absence | 5 |
| 735–737 CE | [Smallpox in eighth-century Japan](storymap/index.html#japan-smallpox-735) | Pending | Numeric | 3 |
| 13th century | [Intestinal disease in Crusader Acre](storymap/index.html#acre-intestinal-disease-1200s) | Pending | Scoped absence | 3 |
| 1347–1353 | [The Black Death](storymap/index.html#black-death-1347) | Pending | Numeric | 5 |
| 1377 | [Ragusa's isolation decree](storymap/index.html#ragusa-1377) | Pending | Scoped absence | 4 |
| 1485–1551 | [English sweating sickness](storymap/index.html#sweating-sickness-1485) | Pending | Scoped absence | 4 |
| 1519–1520 | [Smallpox in central Mexico](storymap/index.html#mexico-smallpox-1520) | Pending | Numeric | 5 |
| 1545–1548 | [The first cocoliztli epidemic](storymap/index.html#cocoliztli-1545) | Pending | Numeric | 5 |
| 1665–1666 | [The Great Plague of London](storymap/index.html#london-plague-1665) | Pending | Numeric | 4 |
| 1690–1694 | [Plague cordons around Bari](storymap/index.html#arrieta-bari-1692) | Pending | Scoped absence | 5 |
| 1720–1722 | [Plague in Marseille and Provence](storymap/index.html#marseille-plague-1720) | Pending | Numeric | 4 |
| 1793 | [Yellow fever in Philadelphia](storymap/index.html#philadelphia-1793) | Pending | Numeric | 7 |
| 1796 | [Jenner's smallpox vaccination](storymap/index.html#jenner-1796) | Pending | Scoped absence | 5 |
| 1798 | [Yellow fever in New York](storymap/index.html#seaman-1798) | Displayed | Numeric | 8 |
| 1817–1824 | [The first cholera pandemic](storymap/index.html#cholera-first-1817) | Pending | Scoped absence | 7 |
| 1826–1837; mapped in 1832 | [The second cholera pandemic and Brigham's map](storymap/index.html#cholera-second-1832) | Pending | Scoped absence | 3 |
| 1850 | [Cholera and Cincinnati geology](storymap/index.html#lea-1850) | Displayed | Numeric | 5 |
| 1853 | [Yellow fever in New Orleans](storymap/index.html#new-orleans-1853) | Displayed | Numeric | 7 |
| 1854 | [Cholera in Soho](storymap/index.html#snow-1854) | Displayed | Numeric | 9 |
| 1889–1893 | [The 1889 respiratory pandemic](storymap/index.html#russian-flu-1889) | Pending | Numeric | 6 |
| 1892 | [Cholera in Hamburg and Altona](storymap/index.html#hamburg-cholera-1892) | Pending | Numeric | 4 |
| 1894 onward | [Plague in Hong Kong and the third pandemic](storymap/index.html#third-plague-hong-kong-1894) | Pending | Scoped absence | 3 |
| 1900-1904 | [Plague in San Francisco](storymap/index.html#san-francisco-plague-1900) | Pending | Numeric | 5 |
| 1900–1920 | [Sleeping sickness around Lake Victoria](storymap/index.html#sleeping-sickness-uganda-1900) | Pending | Numeric | 6 |
| 1901 | [Consumption in Washington](storymap/index.html#tuberculosis-1901) | Displayed | Scoped absence | 7 |
| 1912–1915 | [Trachoma surveys in eastern Kentucky](storymap/index.html#trachoma-kentucky-1912) | Pending | Numeric | 7 |
| 1914–1926 | [Recurring chickenpox in New York City](storymap/index.html#varicella-new-york-1914-1926) | Pending | Numeric | 5 |
| 1916 | [Polio in New York City](storymap/index.html#polio-1916) | Pending | Numeric | 6 |
| 1918–1920 | [The 1918 influenza pandemic](storymap/index.html#influenza-1918) | Pending | Numeric | 10 |
| 1918-1922 | [Epidemic typhus in Russia](storymap/index.html#russian-typhus-1918) | Pending | Numeric | 5 |
| 1934–35 | [Areas believed malarious](storymap/index.html#malaria-1934) | Displayed | Scoped absence | 6 |
| 1955 | [The polio vaccine enters use](storymap/index.html#polio-vaccine-1955) | Pending | Scoped absence | 7 |
| 1957–1958 | [The 1957 H2N2 influenza pandemic](storymap/index.html#influenza-1957) | Pending | Numeric | 7 |
| 1961 onward | [The seventh cholera pandemic begins](storymap/index.html#cholera-seventh-1961) | Pending | Scoped absence | 4 |
| 1963 | [Measles vaccine is licensed](storymap/index.html#measles-vaccine-1963) | Pending | Scoped absence | 8 |
| 1967 | [Marburg virus in European laboratories](storymap/index.html#marburg-laboratories-1967) | Pending | Numeric | 5 |
| 1968–1970 | [The 1968 H3N2 influenza pandemic](storymap/index.html#influenza-1968) | Pending | Numeric | 6 |
| 1969 | [Lassa fever first recognized in Nigeria](storymap/index.html#lassa-recognition-1969) | Pending | Numeric | 6 |
| 1970s | [Smallpox eradication campaigns of the 1970s](storymap/index.html#smallpox-eradication-1970s) | Pending | Scoped absence | 6 |
| 1971–75 | [Measles deaths and reported cases](storymap/index.html#measles-1971-1975) | Displayed | Numeric | 7 |
| 1972 | [The 1972 New World screwworm resurgence](storymap/index.html#screwworm-1972) | Pending | Numeric | 5 |
| 1976 | [Legionnaires' disease in Philadelphia](storymap/index.html#legionnaires-philadelphia-1976) | Pending | Numeric | 6 |
| 1976 | [First recognized Ebola outbreaks](storymap/index.html#ebola-1976) | Displayed | Numeric | 5 |
| 1977 | [Rift Valley fever in Egypt](storymap/index.html#rift-valley-fever-egypt-1977) | Pending | Numeric | 5 |
| 1981 | [Human rabies peaks in China](storymap/index.html#rabies-china-1981) | Pending | Numeric | 5 |
| 1981 onward | [HIV/AIDS enters surveillance](storymap/index.html#hiv-aids-1981) | Pending | Numeric | 7 |
| 1988–2023 | [Polio and the global scale](storymap/index.html#polio-1988-2023) | Displayed | Numeric | 7 |
| 1993 | [Hantavirus in the Four Corners region](storymap/index.html#hantavirus-four-corners-1993) | Pending | Numeric | 5 |
| 1997 | [H5N1 in Hong Kong](storymap/index.html#h5n1-hong-kong-1997) | Pending | Numeric | 5 |
| 2002–2003 | [SARS across borders](storymap/index.html#sars-2003) | Displayed | Numeric | 6 |
| 2005–2006 | [Chikungunya on Réunion Island](storymap/index.html#chikungunya-reunion-2005) | Pending | Numeric | 4 |
| 2009–2010 | [The 2009 H1N1 pandemic](storymap/index.html#h1n1-2009) | Pending | Numeric | 7 |
| 2010–2019 | [The Haiti cholera epidemic](storymap/index.html#haiti-cholera-2010) | Pending | Numeric | 6 |
| 2009–2013 | [Nodding syndrome in northern Uganda](storymap/index.html#nodding-syndrome-uganda-2012) | Pending | Numeric | 6 |
| 2012 | [MERS coronavirus recognized](storymap/index.html#mers-recognition-2012) | Pending | Numeric | 4 |
| 2014–2016 | [Ebola in West Africa](storymap/index.html#ebola-west-africa-2014) | Displayed | Numeric | 6 |
| 2014–2016 | [Scarlet fever resurges in England](storymap/index.html#scarlet-fever-england-2014) | Pending | Numeric | 5 |
| 2015–2016 | [Zika in the Americas](storymap/index.html#zika-2015) | Displayed | Numeric | 6 |
| 2017–2020 | [Cholera in Yemen](storymap/index.html#yemen-cholera-2017) | Pending | Numeric | 5 |
| 2020 onward | [COVID-19 and live dashboards](storymap/index.html#covid-2020) | Displayed | Numeric | 8 |
| 2022–2024 | [Global mpox outbreaks](storymap/index.html#mpox-2022) | Pending | Numeric | 9 |
| 2024 | [Global dengue upsurge](storymap/index.html#dengue-2024) | Pending | Numeric | 5 |
| 2026 | [U.S. measles elimination status](storymap/index.html#measles-2026) | Pending | Numeric | 6 |
| 2026 | [Andes hantavirus aboard the Hondius](storymap/index.html#hondius-hantavirus-2026) | Pending | Numeric | 4 |
