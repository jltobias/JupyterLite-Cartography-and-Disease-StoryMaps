/* Research and historical scholarship linked in each expanded narrative. */
(() => {
  "use strict";
  const literature = {
    "leptospirosis-nicaragua-1995": {
      note: "The 2,259 evaluations and 15 pulmonary-hemorrhage deaths describe the investigated febrile syndrome, not a laboratory-confirmed leptospirosis total. Initial CDC counts were interim. Later national studies and modeled global burden are context, not numbers for this local outbreak.",
      papers: [
        ["Trevejo et al. (1998), Nicaragua epidemic and exposure investigation", "https://doi.org/10.1086/314424"],
        ["CDC (1995), preliminary Nicaragua field report", "https://www.cdc.gov/mmwr/PDF/wk/mm4444.pdf#page=17"],
        ["Muñoz-Zanzi et al. (2020), systematic review of published outbreaks, 1970–2012", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7363284/"],
        ["Costa et al. (2015), modeled worldwide annual burden", "https://doi.org/10.1371/journal.pntd.0003898"]
      ]
    },
    "marseille-plague-1720": {
      note: "Research context: city first-wave and regional 1720–1722 mortality estimates refer to different populations and periods. Diffusion reconstructions depend on uneven local archives.",
      papers: [
        ["Signoli et al., demographic and spatial diffusion study of the 1720 plague", "https://www.persee.fr/doc/acths_0000-0001_2002_act_125_3_4819"],
        ["PLOS ONE (2026), Marseille plague and migration in Martigues", "https://doi.org/10.1371/journal.pone.0346747"],
        ["Humanimals: a socio-ecological reading of the Marseille plague", "https://doi.org/10.1111/1754-0208.12994"]
      ]
    },
    "cholera-second-1832": {
      note: "Research context: Brigham's 1832 city dates are historical observations used by later epidemiologists. They neither prove transmission paths nor supply a full pandemic denominator.",
      papers: [
        ["Chan, Tuite & Fisman (2013), historical epidemiology of the second cholera pandemic", "https://doi.org/10.1371/journal.pone.0072498"],
        ["Koch (2014), the 1831 and 1832 cholera maps and global health", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4258784/"],
        ["Brigham (1832), original treatise and folded map", "https://www.loc.gov/item/07025191/"]
      ]
    },
    "hamburg-cholera-1892": {
      note: "Research context: contemporary and later reports disagree on the exact number of cases. The Hamburg–Altona contrast provides strong historical evidence for filtration but is not a randomized comparison.",
      papers: [
        ["The Epidemiology of Enteric Fever and Cholera in Hamburg (1904)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5544960/"],
        ["Public Health Reports (1895), dated Hamburg case and death tally", "https://stacks.cdc.gov/view/cdc/71478/cdc_71478_DS1.pdf#page=15"],
        ["National Research Council, historical note on Hamburg and Altona filtration", "https://www.ncbi.nlm.nih.gov/books/NBK234165/"]
      ]
    },
    "third-plague-hong-kong-1894": {
      note: "Research context: plague activity in southwest China predates the 1894 Hong Kong epidemic. The bacteriological discovery and later port-city spread occupy different places and time windows.",
      papers: [
        ["Barbieri et al. (2021), Yersinia pestis: the Natural History of Plague", "https://doi.org/10.1128/cmr.00044-19"],
        ["Reorganizing Hospital Space: the 1894 Plague Epidemic in Hong Kong", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10565080/"],
        ["Lynteris, Visual Plague, historical study of plague photography", "https://pure.st-andrews.ac.uk/ws/portalfiles/portal/283017140/Lynteris_MIT_Press_Book_VisualPlague_cc.pdf#page=18"]
      ]
    },
    "cholera-seventh-1961": {
      note: "Research context: genomic reconstruction places precursor evolution before 1961, while historical surveillance dates the pandemic's recognized spread to that year. Modern annual burden estimates are not a cumulative pandemic tally.",
      papers: [
        ["Hu et al. (2016), Origins of the current seventh cholera pandemic", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5137724/"],
        ["Weill et al. (2017), genomic history of the seventh cholera pandemic", "https://doi.org/10.1126/science.aad5901"],
        ["WHO, historical cholera pandemic review", "https://iris.who.int/bitstream/handle/10665/66485/WHO_CDS_CSR_ISR_2000.1.pdf#page=43"]
      ]
    },
    "acre-intestinal-disease-1200s": {
      note: "Research context: archaeological parasite findings document infection at sampled latrines; a comparative medieval survey supplies context, not evidence for a citywide Acre outbreak.",
      papers: [
        ["Mitchell, Anastasiou & Syon (2011), parasites in a Crusader Acre cesspool", "https://doi.org/10.1016/j.ijpp.2011.10.005"],
        ["Mitchell (2015), human parasites in medieval Europe", "https://pubmed.ncbi.nlm.nih.gov/26597073/"]
      ]
    },
    "athens-430-bce": {
      note: "Research context: molecular and clinical hypotheses conflict. The ancient pathogen has not been securely identified, and a positive signal in a few teeth cannot describe the whole epidemic.",
      papers: [
        ["Cunha (2004), competing diagnoses of the Plague of Athens", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7118959/"],
        ["Papagrigorakis et al. (2006), ancient dental-pulp typhoid hypothesis", "https://pubmed.ncbi.nlm.nih.gov/16412683/"],
        ["Shapiro, Rambaut & Gilbert (2006), methodological critique of the typhoid claim", "https://pubmed.ncbi.nlm.nih.gov/16730469/"]
      ]
    },
    "hippocrates-400-bce": {
      note: "Research context: histories of medical geography trace an environmental way of thinking to the Hippocratic text, while distinguishing its ancient theory from modern epidemiologic proof.",
      papers: [
        ["Valencius (2000), histories of medical geography", "https://www.cambridge.org/core/journals/medical-history/article/chapter-1-histories-of-medical-geography/BAB7FC955E6F0F1910225870B69C84AA"],
        ["Tountas (2009), ancient Greek roots of health promotion", "https://doi.org/10.1093/heapro/dap006"],
        ["Insights into infectious disease in the era of Hippocrates (2008)", "https://doi.org/10.1016/j.ijid.2007.11.003"]
      ]
    },
    "antonine-165": {
      note: "Research context: published historical diagnoses differ. The smallpox hypothesis relies on sparse ancient descriptions and lacks a molecular confirmation from this outbreak.",
      papers: [
        ["Haas (2006), historical review of the Antonine plague", "https://pubmed.ncbi.nlm.nih.gov/17195627/"],
        ["Antonine plague and the decline of the Roman Empire (2009), historical analysis", "https://pubmed.ncbi.nlm.nih.gov/20046111/"]
      ]
    },
    "justinian-541": {
      note: "Research context: ancient genomes establish plague at sampled sites, but the scale of mortality and precise Mediterranean routes remain contested by quantitative historians.",
      papers: [
        ["Wagner et al. (2014), genomic analysis of Justinianic plague", "https://doi.org/10.1016/S1473-3099(13)70323-2"],
        ["Mordechai et al. (2019), reassessment of Justinianic mortality", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6926030/"]
      ]
    },
    "japan-smallpox-735": {
      note: "Research context: historical records and transport analysis document a severe eighth-century epidemic; national death estimates and exact transmission pathways are reconstructed, not observed.",
      papers: [
        ["Suzuki (2011), smallpox and the epidemiological heritage of Japan", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3143877/"],
        ["History of Smallpox and Its Spread in Human Populations (2016)", "https://doi.org/10.1128/microbiolspec.poh-0004-2014"]
      ]
    },
    "black-death-1347": {
      note: "Research context: ancient genomes confirm plague in medieval victims and reveal pathogen diversity. Genetic ancestry does not prove a single route for every regional outbreak.",
      papers: [
        ["Haensch et al. (2010), distinct Black Death Yersinia pestis clones", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2951374/"],
        ["Keller et al. (2019), second-pandemic phylogeography", "https://pubmed.ncbi.nlm.nih.gov/31578321/"]
      ]
    },
    "ragusa-1377": {
      note: "Research context: historical studies identify Ragusa's thirty-day isolation decree and situate it among later maritime quarantine systems; the decree itself is not an efficacy trial.",
      papers: [
        ["Tognotti (2013), quarantine from plague to influenza A", "https://wwwnc.cdc.gov/eid/article/19/2/12-0312_article"],
        ["Between Plague and Trade (2023), Dubrovnik maritime lazarettos", "https://iris.unive.it/handle/10278/5041560"]
      ]
    },
    "sweating-sickness-1485": {
      note: "Research context: historical and demographic studies document separate waves, including 1529 in northern Germany; viral explanations remain hypotheses without a recovered pathogen.",
      papers: [
        ["The English Sweat in Lubeck and North Germany, 1529 (2009)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2706052/"],
        ["The English sweating sickness: a viral pulmonary disease? (1998)", "https://pubmed.ncbi.nlm.nih.gov/9536626/"]
      ]
    },
    "mexico-smallpox-1520": {
      note: "Research context: historical-demographic studies separate the 1520 smallpox wave from the longer colonial population collapse and its interacting causes.",
      papers: [
        ["Epidemics, population and tribute in New Spain in the sixteenth century (2023)", "https://www.scielo.org.mx/scielo.php?pid=S1870-719X2023000200001&script=sci_arttext"],
        ["Smallpox Eradication in Mexico, historical research overview", "https://academic.oup.com/edited-volume/61800/chapter-abstract/546410432"]
      ]
    },
    "cocoliztli-1545": {
      note: "Research context: ancient DNA supports enteric fever at one cemetery, whereas climate-based work proposed another mechanism; neither establishes one cause across New Spain.",
      papers: [
        ["Acuna-Soto et al. (2002), megadrought and cocoliztli hypothesis", "https://pubmed.ncbi.nlm.nih.gov/11971767/"],
        ["Epidemics, population and tribute in New Spain (2023), historical demography", "https://www.scielo.org.mx/scielo.php?pid=S1870-719X2023000200001&script=sci_arttext"]
      ]
    },
    "london-plague-1665": {
      note: "Research context: mortality bills and parish records allow spatial analysis, but recorded burials and diagnostic categories are incomplete measures of infection.",
      papers: [
        ["Living standards and plague in London, 1560-1665 (2016)", "https://doi.org/10.1111/ehr.12098"],
        ["The Monarchs' Bills of Mortality: geography of death in 1660s London (2025)", "https://doi.org/10.1080/03058034.2025.2572138"]
      ]
    },
    "arrieta-bari-1692": {
      note: "Research context: scholarship interprets Arrieta's maps as arguments for containment and territorial control; neither map is a measured infection surface.",
      papers: [
        ["Koch (2022), disease mapping and innovation", "https://doi.org/10.1016/j.patter.2022.100507"],
        ["1831: the map that launched the idea of global health (2014)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4258784/"],
        ["Welcome to the revolution: democratization of spatial-temporal data (2021)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8276016/"]
      ]
    },
    "philadelphia-1793": {
      note: "Research context: medical history and social history document the epidemic and its unequal response. Mosquito transmission is a later scientific interpretation, not a period diagnosis.",
      papers: [
        ["The Yellow Fever Epidemic of 1793 in Philadelphia, historical study", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7940069/"],
        ["A Contemporary Black Perspective on the 1793 Epidemic (2019)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6727299/"],
        ["Moreno-Madrinan & Turell (2018), U.S. mosquito-borne disease history", "https://wwwnc.cdc.gov/eid/article/24/5/17-1609_article"]
      ]
    },
    "jenner-1796": {
      note: "Research context: historical work distinguishes Jenner's 1796 experiment, his 1798 publication, earlier cowpox observations, and the later network that distributed vaccine material.",
      papers: [
        ["Catching cowpox: early spread of vaccination, 1798-1810 (2009)", "https://pubmed.ncbi.nlm.nih.gov/19329840/"],
        ["The prevention and eradication of smallpox, historical commentary (2015)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4360126/"]
      ]
    },
    "seaman-1798": {
      note: "Research context: analyses of Seaman's maps place his case and waste-site comparison in early medical cartography; their spatial correlation did not establish the cause of yellow fever. Barrett (2000) describes documentary evidence of an earlier, reported 1792 world disease map by Finke, not an extant image for this stop.",
      papers: [
        ["Barrett (2000), Finke's reported 1792 world disease map", "https://doi.org/10.1016/S0277-9536(99)00344-5"],
        ["Koch (2022), disease mapping and innovation", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9214317/"],
        ["1831: the map that launched the idea of global health (2014)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4258784/"],
        ["Welcome to the revolution: democratization of spatial-temporal data (2021)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8276016/"]
      ]
    },
    "cholera-first-1817": {
      note: "Research context: historical studies reconstruct regional waves and responses in India from incomplete colonial records; an arrival sequence is not proof of an exact transmission route.",
      papers: [
        ["A Dreadful Scourge: Cholera in early nineteenth-century India (2019)", "https://doi.org/10.1017/S0026749X17001032"],
        ["Uncertainty and Managing Randomness: Cholera in Bombay, 1818-1821 (2023)", "https://journal.unnes.ac.id/nju/paramita/article/view/45271"],
        ["Review of Jameson's 1820 Bengal cholera report (1832)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5080879/"]
      ]
    },
    "lea-1850": {
      note: "Research context: later historians examine Lea's unusually detailed local observations while separating his geological explanation from evidence for waterborne cholera.",
      papers: [
        ["Commentary on John Lea's Cholera with Reference to Geological Theory (2013)", "https://doi.org/10.1093/ije/dys242"],
        ["Cholera conundrums: the epidemic world of Lea and Snow (2013)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3600629/"],
        ["Koch (2013), the researcher as amateur: John Lea and cholera", "https://doi.org/10.1093/ije/dys237"]
      ]
    },
    "new-orleans-1853": {
      note: "Research context: contemporary records and historical analyses document mortality and unequal exposure; period claims of innate racial immunity are not accepted as biological fact.",
      papers: [
        ["Strangers' Disease: determinants of 1853 yellow-fever mortality (1995)", "https://doi.org/10.1006/exeh.1995.1022"],
        ["Yellow fever in New Orleans, 1853: abstractions and realities (1958)", "https://pubmed.ncbi.nlm.nih.gov/19593914/"],
        ["Patterson (1992), U.S. yellow-fever epidemics and mortality", "https://www.sciencedirect.com/science/article/pii/027795369290255O"]
      ]
    },
    "snow-1854": {
      note: "Research context: historians distinguish Snow's water-supply investigation from the later emblematic status of his map and pump-handle story.",
      papers: [
        ["Our sense of Snow: myth in medical geography (2000)", "https://www.sciencedirect.com/science/article/pii/S0277953699003457"],
        ["Map-making and myth-making in Broad Street (2000)", "https://www.sciencedirect.com/science/article/pii/S0140673600024429"],
        ["Cholera conundrums: Lea and Snow (2013)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3600629/"]
      ]
    },
    "russian-flu-1889": {
      note: "Research context: historical incidence records and transport-network modeling describe rapid spread; the pathogen was never sampled, so proposed viral identities remain unconfirmed.",
      papers: [
        ["Transmissibility and geographic spread of the 1889 pandemic (2010)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2889325/"],
        ["Health and demographic impacts in Switzerland, 1889-1890 (2024)", "https://www.cambridge.org/core/journals/epidemiology-and-infection/article/health-and-demographic-impacts-of-the-russian-flu-pandemic-in-switzerland-in-18891890-and-in-the-years-thereafter/9A42AE66A8F8DAD0F6077DBCC38A6733"]
      ]
    },
    "tuberculosis-1901": {
      note: "Research context: the Washington case map is an administrative record. Historical mapping scholarship explains how such maps developed alongside notification rules, not a modern confirmation of each diagnosis.",
      papers: [
        ["Vecchioli (1996), epidemiologic maps of Washington, DC, 1878-1909", "https://pmc.ncbi.nlm.nih.gov/articles/PMC1381873/"],
        ["Koch (2022), disease mapping and innovation", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9214317/"],
        ["Regional and racial inequality in infectious disease mortality, 1900-1948 (2019)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7258300/"]
      ]
    },
    "polio-1916": {
      note: "Research context: original surveillance and later spatial analysis describe a wave radiating from the New York area, while case ascertainment and local reporting varied.",
      papers: [
        ["Results of the Recent Epidemic of Poliomyelitis in New York State (1917)", "https://jamanetwork.com/journals/jama/article-abstract/441803"],
        ["Spatial structure of the 1916 poliomyelitis epidemic (2005)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC1473030/"]
      ]
    },
    "varicella-new-york-1914-1926": {
      note: "Research context: the 1914–1926 New York counts document repeated seasonal varicella waves. A later four-city study and pre-vaccine Copenhagen data support comparing epidemic timing across places; they do not extend the New York count or identify one continuous outbreak.",
      papers: [
        ["Rivers & Eldridge (1929), monthly New York City varicella reports, 1914–1926", "https://doi.org/10.1084/jem.49.6.899"],
        ["Coleman (2016), historical varicella reports in four U.S. cities, 1924–1932", "https://doi.org/10.1177/2050312116658909"],
        ["Metcalf et al. (2009), pre-vaccination Copenhagen childhood infection seasonality", "https://doi.org/10.1098/rspb.2009.1058"]
      ]
    },
    "influenza-1918": {
      note: "Research context: comparative mortality studies show large geographic variation, while analyses of U.S. cities connect intervention timing with different epidemic curves. Global totals are modeled estimates.",
      papers: [
        ["Patterson and Pyle (1991), geography and mortality of the pandemic", "https://pubmed.ncbi.nlm.nih.gov/2021692/"],
        ["Markel et al. (2007), interventions in 43 U.S. cities", "https://pubmed.ncbi.nlm.nih.gov/17684187/"],
        ["Public health interventions and epidemic intensity in 17 cities (2007)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC1849867/"],
        ["Reassessing global 1918 influenza mortality (2018)", "https://doi.org/10.1093/aje/kwy191"]
      ]
    },
    "malaria-1934": {
      note: "Research context: the 1934-1935 army map represents a period risk judgment. Historical U.S. malaria studies describe shifting surveillance and control, rather than validating every shaded location as a measured case rate.",
      papers: [
        ["Water won't run uphill: New Deal malaria control, 1933-1940 (1998)", "https://pubmed.ncbi.nlm.nih.gov/9653745/"],
        ["Effects of WPA anti-malaria programs in Georgia, 1932-1947 (2013)", "https://www.sciencedirect.com/science/article/pii/S0014498313000363"],
        ["Eliminating malaria in the American South: 1930s Alabama (2014)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4007881/"]
      ]
    },
    "polio-vaccine-1955": {
      note: "Research context: the 1954 field trial supports vaccine efficacy, while subsequent safety literature documents why manufacturing and surveillance mattered during rollout.",
      papers: [
        ["Francis et al. (1955), evaluation of the 1954 Salk vaccine field trial", "https://pubmed.ncbi.nlm.nih.gov/14392076/"],
        ["Salk (1955), preparation and use of poliomyelitis vaccine", "https://doi.org/10.1001/jama.1955.02960140001001"],
        ["The Cutter Incident, 50 Years Later (2005)", "https://doi.org/10.1056/NEJMp048180"]
      ]
    },
    "influenza-1957": {
      note: "Research context: serologic and mortality research distinguishes the H2N2 virus from modeled, geographically variable excess deaths over several seasons.",
      papers: [
        ["Global Mortality Impact of the 1957-1959 Influenza Pandemic (2016)", "https://doi.org/10.1093/infdis/jiv534"],
        ["Kilbourne (2006), influenza pandemics of the twentieth century", "https://wwwnc.cdc.gov/eid/article/12/1/05-1254_article"],
        ["The 1957 pandemic of influenza in India (1959)", "https://pubmed.ncbi.nlm.nih.gov/13651910/"]
      ]
    },
    "measles-vaccine-1963": {
      note: "Research context: clinical studies of early live and inactivated vaccines document the 1963 transition; later coverage and elimination were gradual and uneven.",
      papers: [
        ["Controlled trial of live measles vaccine (1963)", "https://doi.org/10.1001/archpedi.1963.02080050269004"],
        ["Experimental vaccination against measles (1963)", "https://doi.org/10.1001/jama.1963.73700220010020b"],
        ["Measles and the modern history of vaccination (2019)", "https://doi.org/10.1177/0033354919826558"]
      ]
    },
    "marburg-laboratories-1967": {
      note: "Research context: WHO combines 29 German cases and 2 Yugoslav cases, with 7 deaths in Germany. A later review classifies 25 primary and 6 secondary infections; the later African outbreaks have separate case definitions and totals.",
      papers: [
        ["CDC (1975), historical MMWR review of the 1967 laboratory outbreaks", "https://stacks.cdc.gov/view/cdc/965/cdc_965_DS1.pdf#page=2"],
        ["M?hlberger (2012), Forty-Five Years of Marburg Virus Research", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3497034/"],
        ["WHO, Marburg virus disease fact sheet and historical outbreak table", "https://www.who.int/en/news-room/fact-sheets/detail/marburg-virus-disease"],
        ["BMJ (1975), Marburg virus disease in South Africa and comparison with 1967", "https://www.bmj.com/content/bmj/4/5995/489.full.pdf#page=1"]
      ]
    },
    "russian-typhus-1918": {note:"Historical estimates place deaths at roughly two to three million for 1918-1922; a 1923 report's 25-30 million estimated cases covers 1918-1921. Different windows and wartime underreporting prevent a single case-fatality calculation.",papers:[
      ["Patterson (1993), Typhus and its control in Russia, 1870-1940", "https://www.cambridge.org/core/journals/medical-history/article/typhus-and-its-control-in-russia-18701940/0AF993E555D30A9F8DCD864F4DDD4344"],
      ["JAMA (1923), Famine and the Incidence of Communicable Disease", "https://jamanetwork.com/journals/jama/article-abstract/234129"],
      ["European Health Conference (1922), typhus in Russia, 1918-1921", "https://upload.wikimedia.org/wikipedia/commons/0/06/European_health_conference_held_at_Warsaw_from_March_20th_to_28th%2C_1922_%28IA_europeanhealthco00euro%29.pdf#page=52"],
      ["Khmel et al. (2021), Typhus epidemic in Russia: results and lessons", "https://bulleten-nriph.ru/index.php/journal/en/article/view/1573"]]},
    "san-francisco-plague-1900": {note:"The 1955 federal monograph gives 121 cases and 118 deaths for 1900-1904; a 1940 federal review gives 113 deaths. Historical mapping uses recorded case addresses, while quarantine policy also requires social-history context.",papers:[
      ["Link (1955), A History of Plague in the United States", "https://stacks.cdc.gov/view/cdc/7576/cdc_7576_DS1.pdf#page=19"],
      ["U.S. Public Health Reports (1900), original San Francisco investigation", "https://stacks.cdc.gov/view/cdc/66620/cdc_66620_DS1.pdf#page=1"],
      ["UCSF, Mapping the plague in San Francisco's Chinatown", "https://humsci.ucsf.edu/news/mapping-plague-san-francisco%E2%80%99s-chinatown"],
      ["Quarantine and Social Inequity (2004), historical public-health analysis", "https://jamanetwork.com/journals/jama/fullarticle/197753"]]},
    "h5n1-hong-kong-1997": {note:"The 1997 outbreak comprised 18 confirmed human cases and six deaths. A case-control study linked illness to live-poultry exposure; poultry virus studies concern a different surveillance layer.",papers:[
      ["CDC, 1997 H5N1 historical surveillance summary", "https://www.cdc.gov/bird-flu/avian-timeline/1960-1999.html"],
      ["Mounts et al. (1999), case-control study of live-poultry exposure", "https://pubmed.ncbi.nlm.nih.gov/10395870/"],
      ["Shortridge et al. (1998), characterization of poultry H5N1 viruses", "https://pubmed.ncbi.nlm.nih.gov/9878612/"],
      ["Isolation of avian H5N1 viruses from humans, Hong Kong (1998)", "https://jamanetwork.com/journals/jama/fullarticle/187193"]]},
    "mers-recognition-2012": {note:"The Saudi viral discovery and retrospectively confirmed Jordan hospital cluster are distinct investigations. Two confirmed fatal Jordan cases and eleven probable cases are not a worldwide 2012 tally.",papers:[
      ["Zaki et al. (2012), isolation of a novel coronavirus in Saudi Arabia", "https://doi.org/10.1056/NEJMoa1211721"],
      ["WHO (2013), MERS global summary and retrospective Jordan cluster", "https://www.who.int/publications/m/item/who-mers-global-summary-of-novel-coronavirus-infection-as-of-8-may-2013"],
      ["ECDC (2013), Jordan hospital cluster review", "https://www.ecdc.europa.eu/sites/default/files/media/en/publications/Publications/RRA-ECDC-MERS-CoV-Sixth-update.pdf#page=5"],
      ["WHO, MERS fact sheet and later camel reservoir evidence", "https://www.who.int/news-room/fact-sheets/detail/middle-east-respiratory-syndrome-coronavirus-%28mers-cov%29"]]},
    "hondius-hantavirus-2026": {note:"WHO's July final total is 13 cases and three deaths. A later investigation reclassified cases as twelve confirmed and one probable; port calls and contact locations are not identical to infection sites.",papers:[
      ["WHO (2026), dated outbreak investigation and contact tracing", "https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON604"],
      ["WHO (July 2026), final outbreak count", "https://www.who.int/news-room/speeches/item/who-director-general-s-opening-remarks-at-the-media-briefing---2-july-2026"],
      ["Eurosurveillance (2026), multi-country investigation", "https://pubmed.ncbi.nlm.nih.gov/42318653/"],
      ["ECDC, Andes virus cruise-ship outbreak summary", "https://www.ecdc.europa.eu/en/infectious-disease-topics/hantavirus-infection/surveillance-and-updates/andes-hantavirus-outbreak"]]},
    "rift-valley-fever-egypt-1977": {
      note: "Research context: about 18,000 official clinical cases and 598 deaths were reported in 1977. A larger retrospective illness estimate uses a different denominator. Spatial reviews and hydrology models were published later and do not provide a contemporaneous patient map.",
      papers: [
        ["Chamberlain, ed. (1980), contemporary report of Egypt's 1977 epidemic", "https://stacks.cdc.gov/view/cdc/58394/cdc_58394_DS1.pdf#page=148"],
        ["Laughlin et al. (1979), spectrum of human illness in Egypt", "https://pubmed.ncbi.nlm.nih.gov/575446/"],
        ["Systematic review of Rift Valley fever epidemiology, 1931-2014", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4522434/"],
        ["Statistical model of Rift Valley fever activity in Egypt (2014)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3947558/"]
      ]
    },
    "lassa-recognition-1969": {
      note: "Research context: the original Nigerian hospital cluster comprised three nurses, two of whom died. The contemporaneous report separately describes a surviving laboratory investigator infected in the United States. Later serology suggests Lassa infection before recognition in 1969.",
      papers: [
        ["National Communicable Disease Center (1969), original Lassa virus report", "https://stacks.cdc.gov/view/cdc/798/cdc_798_DS1.pdf#page=1"],
        ["Frame et al. (1970), original clinical and pathological account", "https://doi.org/10.4269/ajtmh.1970.19.670"],
        ["Bond et al. (2013), historical cases and retrospective antibodies", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3583312/"],
        ["McCormick et al. (1987), prospective epidemiology and ecology of Lassa fever", "https://doi.org/10.1093/infdis/155.3.437"]
      ]
    },
    "influenza-1968": {
      note: "Research context: analyses of the H3N2 pandemic show that mortality waves differed between countries and years, so a single 1968 snapshot cannot represent the entire pandemic.",
      papers: [
        ["Multinational impact of the 1968 Hong Kong influenza pandemic (2005)", "https://pubmed.ncbi.nlm.nih.gov/15962218/"],
        ["Fifty years of influenza A(H3N2) following the 1968 pandemic (2020)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7144439/"]
      ]
    },
    "measles-1971-1975": {
      note: "Research context: a study of 1971-1975 measles mortality supports reading deaths per reported case carefully; underreporting and small local counts limit comparisons of mapped ratios.",
      papers: [
        ["Measles mortality in the United States, 1971-1975 (1980)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC1619577/"],
        ["Current status of measles in the United States (1971)", "https://pubmed.ncbi.nlm.nih.gov/5127073/"],
        ["Current status of measles in the United States, 1973-1977 (1978)", "https://pubmed.ncbi.nlm.nih.gov/659926/"]
      ]
    },
    "screwworm-1972": {
      note: "Research context: the USDA National Agricultural Library records 90,000 confirmed Texas livestock cases in 1972, not a U.S. total. Climate and control studies model the wider geography; the 1933-1934, 2016, and 2026 episodes are distinct.",
      papers: [
        ["USDA National Agricultural Library, 1972 outbreak account and period map", "https://www.nal.usda.gov/exhibits/speccoll/exhibits/show/stop-screwworms--selections-fr/1970-1975"],
        ["Gutierrez, Ponti and Arias (2019), screwworm eradication, climate, and geography", "https://doi.org/10.1111/mve.12362"],
        ["USDA National Agricultural Library, archival 1972 confirmed-case map record", "https://www.nal.usda.gov/exhibits/speccoll/items/show/7253"],
        ["USDA APHIS, epidemiological investigation of the separate 2016 Florida Keys outbreak", "https://www.aphis.usda.gov/sites/default/files/nws-epi-report.pdf"]
      ]
    },
    "smallpox-eradication-1970s": {
      note: "Research context: field studies in West and Central Africa and Rajasthan describe active case finding and outbreak containment in different settings. Certification followed the last naturally occurring case; none of these sources supplies a single programme-wide case or death total.",
      papers: [
        ["Foege, Millar & Lane (1971), Selective epidemiologic control in smallpox eradication", "https://doi.org/10.1093/oxfordjournals.aje.a121325"],
        ["Singh, Tomaszunas & White (1977), Smallpox eradication in Rajasthan, India", "https://pubmed.ncbi.nlm.nih.gov/21557/"],
        ["The confirmation and maintenance of smallpox eradication (1980)", "https://doi.org/10.1056/NEJM198011273032204"]
      ]
    },
    "legionnaires-philadelphia-1976": {
      note: "Research context: the original field investigation compared hotel and nearby exposures but did not prove an environmental reservoir. Laboratory work identified a previously unrecognized bacterium after the outbreak; later retrospective counts should not be confused with the 1977 interim tally.",
      papers: [
        ["Fraser et al. (1977), Legionnaires' Disease—Description of an Epidemic of Pneumonia", "https://doi.org/10.1056/NEJM197712012972201"],
        ["McDade, Shepard et al. (1977), Isolation of a Bacterium and Demonstration of Its Role in Other Respiratory Disease", "https://doi.org/10.1056/NEJM197712012972202"],
        ["CDC (1977), Follow-up on Respiratory Illness—Philadelphia", "https://www.cdc.gov/mmwr/preview/mmwrhtml/00045731.htm"]
      ]
    },
    "ebola-1976": {
      note: "Research context: the two original field reports document distinct outbreaks and healthcare-associated transmission. Mylne et al. (2014) retrospectively reconstruct their geographic spread; its mapped clusters have varying location precision and cannot make unsurveyed locations disease-free.",
      papers: [
        ["WHO/International Commission (1978), Ebola in Zaire, 1976", "https://pubmed.ncbi.nlm.nih.gov/307456/"],
        ["WHO/International Study Team (1978), Ebola in Sudan, 1976", "https://pubmed.ncbi.nlm.nih.gov/307455/"],
        ["Mylne et al. (2014), geographic spread of past Ebola outbreaks", "https://doi.org/10.1038/sdata.2014.42"]
      ]
    },
    "hiv-aids-1981": {
      note: "Research context: the June 1981 report marks U.S. recognition, while archived viral sequences and phylogeography place HIV circulation decades earlier in central Africa.",
      papers: [
        ["Faria et al. (2014), early HIV-1 epidemic and spatial spread", "https://pubmed.ncbi.nlm.nih.gov/25278604/"],
        ["Direct evidence of HIV-1 diversity in Kinshasa by 1960 (2008)", "https://doi.org/10.1038/nature07390"],
        ["First Report of AIDS: retrospective surveillance account (2001)", "https://jamanetwork.com/journals/jama/fullarticle/1844153"]
      ]
    },
    "rabies-china-1981": {
      note: "Research context: 7,037 reported human cases is an annual 1981 China surveillance peak. Published maps of later years and aggregate province totals cannot be treated as a map of those 1981 cases; a separate death total is not established here.",
      papers: [
        ["Zhang and colleagues (2005), Human Rabies in China, 1950-2004", "https://wwwnc.cdc.gov/eid/article/11/12/04-0775_article"],
        ["Human Rabies in China, 1960-2014: a descriptive epidemiological study (2016)", "https://doi.org/10.1371/journal.pntd.0004874"],
        ["Analysis of Rabies in China: Transmission Dynamics and Control (2011)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3137549/"],
        ["Neglected tropical diseases in China: progress towards elimination (2019)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6775666/"]
      ]
    },
    "polio-1988-2023": {
      note: "Research context: eradication surveillance documents the fall in wild poliovirus while distinguishing vaccine-derived outbreaks and environmental detections from wild-virus cases.",
      papers: [
        ["Progress toward polio eradication worldwide, 2022-2023 (2024)", "https://pubmed.ncbi.nlm.nih.gov/38753550/"],
        ["Surveillance to track progress toward polio eradication, 2022-2023 (2024)", "https://www.cdc.gov/mmwr/volumes/73/wr/mm7313a1.htm"],
        ["Environmental and clinical surveillance for the polio endgame (2025)", "https://doi.org/10.1371/journal.pgph.0004168"]
      ]
    },
    "sars-2003": {
      note: "Research context: contact tracing and transmission models support the Hong Kong hotel and healthcare-linked spread, while changing case definitions affected contemporaneous maps.",
      papers: [
        ["Riley et al. (2003), SARS transmission and interventions in Hong Kong", "https://pubmed.ncbi.nlm.nih.gov/12766206/"],
        ["Epidemiological determinants of SARS spread in Hong Kong (2003)", "https://pubmed.ncbi.nlm.nih.gov/12781533/"],
        ["Public health interventions and SARS spread (2004)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3329045/"]
      ]
    },
    "h1n1-2009": {
      note: "Research context: travel and surveillance studies describe early international spread; later models estimate a substantially larger burden than laboratory-confirmed deaths alone.",
      papers: [
        ["Dawood et al. (2012), modeled first-year global H1N1 mortality", "https://pubmed.ncbi.nlm.nih.gov/22738893/"],
        ["Simonsen et al. (2013), GLaMOR global mortality model", "https://doi.org/10.1371/journal.pmed.1001558"],
        ["Information technology and global H1N1 case surveillance (2010)", "https://doi.org/10.1056/NEJMsr1002707"]
      ]
    },
    "haiti-cholera-2010": {
      note: "Research context: Haitian-led surveillance and field investigations identified early Artibonite clusters; genomic comparisons support a Nepal-linked introduction. First-year spatial studies and nine-year WHO totals use different observation windows. The 2022 resurgence is separate.",
      papers: [
        ["Piarroux et al. (2011), early outbreak clusters and Artibonite transmission", "https://doi.org/10.3201/eid1707.110059"],
        ["Hendriksen et al. (2011), Nepal–Haiti V. cholerae genome comparison", "https://doi.org/10.1128/mBio.00157-11"],
        ["Gaudart et al. (2013), spatiotemporal dynamics in the first epidemic year", "https://doi.org/10.1371/journal.pntd.0002145"],
        ["CDC (2010), early surveillance and department-level case map", "https://www.cdc.gov/mmwr/preview/mmwrhtml/mm5948a4.htm"]
      ]
    },
    "chikungunya-reunion-2005": {
      note: "Research context: surveillance estimates symptomatic illness while serology measures evidence of infection. Death-certificate mentions and excess-mortality analysis use different measures; neither alone proves an individual cause of death. The 2013 Americas epidemic is outside this stop's totals.",
      papers: [
        ["Josseran et al. (2006), Réunion outbreak and mortality analysis", "https://doi.org/10.3201/eid1212.060710"],
        ["Santé publique France (2008), SEROCHIK population serosurvey and risk factors", "https://www.santepubliquefrance.fr/index.php/en/regions-et-territoires/ocean-indien/article/factors-influencing-chikungunya-virus-infection-reunion-results-serochik-population-based"],
        ["Larrieu et al. (2012), Réunion surveillance, 2005–2011", "https://www.santepubliquefrance.fr/index.php/en/regions-et-territoires/ocean-indien/article/epidemiological-surveillance-chikungunya-reunion-between-2005-and-2011"]
      ]
    },
    "scarlet-fever-england-2014": {
      note: "Research context: statutory notifications document the modern increase, whereas nineteenth-century death registrations document severity in a different era. The bacterial typing studies investigate possible contributors without establishing one cause for every English outbreak. Invasive group A strep is a distinct surveillance outcome.",
      papers: [
        ["Lamagni et al. (2018), England 2014–2016 population-based surveillance", "https://doi.org/10.1016/S1473-3099(17)30693-X"],
        ["Turner et al. (2016), 2014 North-West London upsurge and bacterial typing", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4880090/"],
        ["Lynskey et al. (2019), toxigenic M1 lineage during increased English activity", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6838661/"],
        ["Duncan, Duncan & Scott (1996), nineteenth-century England and Wales mortality cycles", "https://doi.org/10.1017/S0950268800059161"]
      ]
    },
    "nodding-syndrome-uganda-2012": {
      note: "Research context: early head-nodding reports, a Kitgum case-control investigation, and the 2013 three-district prevalence survey use different populations and case definitions. Onchocerciasis is associated with the syndrome in some studies, but a direct cause or contagious transmission has not been established.",
      papers: [
        ["Uganda Ministry of Health and CDC (2014), three-district prevalence survey", "https://www.cdc.gov/mmwr/preview/mmwrhtml/mm6328a2.htm"],
        ["Foltz et al. (2013), Kitgum District case-control investigation", "https://doi.org/10.1371/journal.pone.0066419"],
        ["Dowell et al. (2013), clinical and geographic review", "https://wwwnc.cdc.gov/eid/article/19/9/13-0401_article"],
        ["Risk factors for nodding syndrome in northern Uganda (2021), case-control study", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8621683/"]
      ]
    },
    "hantavirus-four-corners-1993": {
      note: "Research context: the original Four Corners cluster led to recognition of Sin Nombre virus. CDC's later 48 cases and 27 deaths are nationwide 1993 surveillance figures; the 1993 preliminary report, 1994 map, and 1993–1995 exposure study cover different populations and dates.",
      papers: [
        ["CDC (1994), early HPS investigation and preliminary 1993 counts", "https://www.cdc.gov/mmwr/preview/mmwrhtml/00025007.htm"],
        ["CDC (2016), revised U.S. annual HPS cases and fatal cases", "https://stacks.cdc.gov/view/cdc/46617"],
        ["Van Hook (2018), 25th-anniversary review of the Four Corners investigation", "https://doi.org/10.3201/eid2411.180381"],
        ["Four Corners climate and exposure-site analysis, 1993–1995 (1999)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2627709/"]
      ]
    },
    "sleeping-sickness-uganda-1900": {
      note: "Research context: this was a geographically concentrated epidemic of tsetse-transmitted disease, now grouped among neglected tropical diseases. Historical mortality is estimated, not enumerated; parasite subspecies and the relative roles of colonial movement and ecological change remain debated.",
      papers: [
        ["Fèvre et al. (2004), clinical reanalysis of Uganda's 1900–1920 epidemic", "https://wwwnc.cdc.gov/eid/article/10/4/02-0626_article"],
        ["Headrick (2014), East and Central African epidemics and colonial responses", "https://doi.org/10.1371/journal.pntd.0002772"],
        ["Sleeping sickness in Uganda: historical and current distributions (2006)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC1832067/"],
        ["The history of the neglected tropical disease movement (2021), later policy context", "https://pubmed.ncbi.nlm.nih.gov/33508096/"]
      ]
    },
    "trachoma-kentucky-1912": {
      note: "Research context: the 1912 and 1915 Kentucky surveys used different samples, and the 1915 county map includes inferred as well as observed presence. Historical ophthalmia was a broad eye-disease label, so Napoleonic reports cannot all be diagnosed as trachoma retrospectively.",
      papers: [
        ["McMullen (1915), eastern Kentucky trachoma survey and county map", "https://stacks.cdc.gov/view/cdc/67554/cdc_67554_DS1.pdf#page=1"],
        ["Clark (1914), Virginia and West Virginia mountain trachoma survey", "https://stacks.cdc.gov/view/cdc/67514/cdc_67514_DS1.pdf#page=5"],
        ["Allen & Semba (2002), U.S. trachoma surveillance and immigration history", "https://doi.org/10.1016/S0039-6257(02)00340-5"],
        ["Mohammadpour et al. (2016), trachoma history and modern control", "https://doi.org/10.1016/j.joco.2016.08.011"]
      ]
    },
    "ebola-west-africa-2014": {
      note: "Research context: epidemiologic and genomic studies trace interconnected West African outbreaks; the December 2014 map is an interim surveillance snapshot, not a final epidemic total.",
      papers: [
        ["WHO Ebola Response Team (2014), first nine months of the epidemic", "https://doi.org/10.1056/NEJMoa1411100"],
        ["Gire et al. (2014), genomic surveillance of Ebola transmission", "https://doi.org/10.1126/science.1259657"],
        ["Spatiotemporal analysis of the 2014 West African Ebola epidemic (2016)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5145133/"]
      ]
    },
    "zika-2015": {
      note: "Research context: surveillance and case-control research strengthen the link between prenatal Zika infection and microcephaly, while reported infection maps depend on testing and case definitions.",
      papers: [
        ["Brazilian case-control study of Zika and microcephaly (2018)", "https://pubmed.ncbi.nlm.nih.gov/29242091/"],
        ["Brazilian surveillance analysis of infection-related microcephaly (2017)", "https://pubmed.ncbi.nlm.nih.gov/28647172/"],
        ["Nationwide observational analysis of Zika and birth outcomes (2019)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6400331/"]
      ]
    },
    "yemen-cholera-2017": {
      note: "Research context: district-level surveillance, dynamic mapping, and pathogen genomes document overlapping waves amid conflict; most reported cases were suspected rather than laboratory confirmed.",
      papers: [
        ["Camacho et al. (2018), Yemen cholera surveillance analysis", "https://doi.org/10.1016/S2214-109X(18)30230-4"],
        ["Dynamic mapping of cholera in Yemen, 2016-2019 (2022)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9192410/"],
        ["Genomic insights into the 2016-2017 Yemen epidemic (2019)", "https://doi.org/10.1038/s41586-018-0818-3"]
      ]
    },
    "covid-2020": {
      note: "Research context: dashboard methods explain near-real-time reporting, while excess-mortality estimates reveal the limits of confirmed-case and reported-death maps. The displayed map remains an August 2020 snapshot.",
      papers: [
        ["Dong, Du & Gardner (2020), interactive COVID-19 dashboard", "https://doi.org/10.1016/S1473-3099(20)30120-1"],
        ["COVID-19 excess mortality systematic analysis, 2020-2021 (2022)", "https://doi.org/10.1016/S0140-6736(21)02796-3"],
        ["Evaluating COVID-19 reporting and testing in 31 countries (2021)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8299143/"]
      ]
    },
    "mpox-2022": {
      note: "Research context: clinical and genomic studies describe the 2022 clade IIb outbreak, while a later spatial analysis combines reports through 2024. Its correlations do not establish transmission routes. The later clade I emergency has a distinct epidemiology.",
      papers: [
        ["Thornhill et al. (2022), mpox cases across 16 countries", "https://doi.org/10.1056/NEJMoa2207323"],
        ["Phylogenomic characterization of the 2022 outbreak (2022)", "https://doi.org/10.1038/s41591-022-01907-y"],
        ["Global genomic surveillance of monkeypox virus (2025)", "https://doi.org/10.1038/s41591-024-03370-3"],
        ["Tiwari et al. (2025), global mpox spatial analysis, 2022–2024", "https://doi.org/10.1016/j.jiph.2025.102969"]
      ]
    },
    "dengue-2024": {
      note: "Research context: WHO surveillance documents the 2024 record, while climate analyses investigate contributing conditions. Reporting systems and models measure different outcomes.",
      papers: [
        ["Rising dengue risk with ENSO amplitude and teleconnections (2025)", "https://doi.org/10.1038/s41467-025-63655-0"],
        ["2024 dengue outbreak at Bahia Blanca, Argentina (2025)", "https://pubmed.ncbi.nlm.nih.gov/41113514/"]
      ]
    },
    "measles-2026": {
      note: "Research context: the 2026 status statement is a dated public-health determination. Recent spatial studies analyze susceptible clusters and outbreak risk; they do not replace the official elimination decision.",
      papers: [
        ["County, district and community measles transmission, 2013-2025 (2026)", "https://doi.org/10.1038/s41591-026-04561-w"],
        ["Health and economic repercussions of declining U.S. MMR coverage (2026)", "https://doi.org/10.1073/pnas.2605971123"],
        ["CDC (2025), U.S. measles outbreak surveillance update", "https://www.cdc.gov/mmwr/volumes/74/wr/mm7414a1.htm"]
      ]
    },
  };
  for (const stop of window.STORYMAP_STOPS) {
    const entry = literature[stop.id];
    if (!entry) throw new Error(`Missing literature for ${stop.id}`);
    stop.expanded.paragraphs.push(entry.note);
    stop.expanded.publications.push(...entry.papers.map(([label, url]) => ({ label, url })));
  }
})();
