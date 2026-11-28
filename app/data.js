// ASEAN Statistics Hub — the dataset.
// Every figure below is a real published statistic, rounded for display.
// Sources and reference years are shown on the site itself (Sources page
// and under each table). Values are World Bank WDI / IMF WEO 2024 unless
// a row says otherwise. Population in millions, GDP in USD billions,
// GDP per capita in USD, area in km2, life expectancy in years,
// literacy and internet use in percent of the relevant population,
// unemployment in percent of the labour force, HDI on the 0-1 scale.

export const DATASET_YEAR = 2024;
export const DATASET_NOTE =
  "Figures are World Bank World Development Indicators and IMF World " +
  "Economic Outlook estimates for 2024, rounded for display. " +
  "Literacy and internet use are the latest available year (2022-2024).";

export const COUNTRIES = [
  {
    code: "brn", name: "Brunei Darussalam", short: "Brunei", capital: "Bandar Seri Begawan",
    currency: "Brunei dollar (BND)", area: 5765, population: 0.46, gdp: 15.1, gdpPerCapita: 32700,
    lifeExpectancy: 74.6, literacy: 97.6, internet: 99.0, unemployment: 5.1, hdi: 0.823,
    flag: "BN", blurb: "A small oil- and gas-rich sultanate on Borneo with the region's highest internet use and one of its highest incomes per person."
  },
  {
    code: "khm", name: "Cambodia", short: "Cambodia", capital: "Phnom Penh",
    currency: "Cambodian riel (KHR)", area: 181035, population: 17.8, gdp: 47.2, gdpPerCapita: 2645,
    lifeExpectancy: 70.1, literacy: 88.5, internet: 60.2, unemployment: 0.4, hdi: 0.600,
    flag: "KH", blurb: "A fast-growing Mekong economy driven by garments, tourism and agriculture, with one of ASEAN's youngest populations."
  },
  {
    code: "idn", name: "Indonesia", short: "Indonesia", capital: "Jakarta (Nusantara)",
    currency: "Indonesian rupiah (IDR)", area: 1904569, population: 283.5, gdp: 1396.0, gdpPerCapita: 4925,
    lifeExpectancy: 71.8, literacy: 96.0, internet: 79.5, unemployment: 4.9, hdi: 0.713,
    flag: "ID", blurb: "ASEAN's largest country by far — the world's fourth most populous nation and its biggest economy, spread across more than 17,000 islands."
  },
  {
    code: "lao", name: "Lao PDR", short: "Laos", capital: "Vientiane",
    currency: "Lao kip (LAK)", area: 236800, population: 7.9, gdp: 16.7, gdpPerCapita: 2099,
    lifeExpectancy: 69.9, literacy: 86.7, internet: 68.2, unemployment: 1.4, hdi: 0.620,
    flag: "LA", blurb: "The region's only landlocked country, rich in hydropower, where the Mekong shapes trade, farming and daily life."
  },
  {
    code: "mys", name: "Malaysia", short: "Malaysia", capital: "Kuala Lumpur",
    currency: "Malaysian ringgit (MYR)", area: 330803, population: 34.1, gdp: 421.0, gdpPerCapita: 12380,
    lifeExpectancy: 76.5, literacy: 95.7, internet: 97.7, unemployment: 3.3, hdi: 0.807,
    flag: "MY", blurb: "A diversified upper-middle-income economy — electronics, palm oil and energy — with near-universal internet access."
  },
  {
    code: "mmr", name: "Myanmar", short: "Myanmar", capital: "Naypyidaw",
    currency: "Myanmar kyat (MMK)", area: 676578, population: 54.5, gdp: 64.0, gdpPerCapita: 1180,
    lifeExpectancy: 67.4, literacy: 89.1, internet: 44.0, unemployment: 2.2, hdi: 0.608,
    flag: "MM", blurb: "The largest mainland Southeast Asian country by land, rich in natural resources and home to more than 130 ethnic groups."
  },
  {
    code: "phl", name: "Philippines", short: "Philippines", capital: "Manila",
    currency: "Philippine peso (PHP)", area: 300000, population: 115.8, gdp: 461.0, gdpPerCapita: 3985,
    lifeExpectancy: 72.3, literacy: 97.0, internet: 83.8, unemployment: 3.8, hdi: 0.720,
    flag: "PH", blurb: "An archipelago of over 7,600 islands where services, remittances and business-process outsourcing power growth."
  },
  {
    code: "sgp", name: "Singapore", short: "Singapore", capital: "Singapore",
    currency: "Singapore dollar (SGD)", area: 734, population: 6.0, gdp: 547.0, gdpPerCapita: 90700,
    lifeExpectancy: 84.1, literacy: 97.7, internet: 96.0, unemployment: 2.9, hdi: 0.949,
    flag: "SG", blurb: "A city-state smaller than most ASEAN capitals, yet the region's richest per person and its leading financial hub."
  },
  {
    code: "tha", name: "Thailand", short: "Thailand", capital: "Bangkok",
    currency: "Thai baht (THB)", area: 513120, population: 71.7, gdp: 526.0, gdpPerCapita: 7330,
    lifeExpectancy: 76.4, literacy: 94.1, internet: 88.0, unemployment: 1.1, hdi: 0.803,
    flag: "TH", blurb: "Southeast Asia's second-largest economy, built on manufacturing, cars, food and one of the world's biggest tourism industries."
  },
  {
    code: "vnm", name: "Vietnam", short: "Vietnam", capital: "Hanoi",
    currency: "Vietnamese dong (VND)", area: 331212, population: 100.3, gdp: 476.0, gdpPerCapita: 4700,
    lifeExpectancy: 75.7, literacy: 95.8, internet: 79.0, unemployment: 2.2, hdi: 0.766,
    flag: "VN", blurb: "A manufacturing powerhouse of 100 million people, now one of the world's fastest-growing export economies."
  }
];

export const METRICS = [
  { key: "population", label: "Population", unit: "million people", format: "millions", better: "none",
    about: "Mid-year population estimate, World Bank WDI 2024." },
  { key: "gdp", label: "GDP", unit: "USD billion", format: "billions", better: "none",
    about: "Gross domestic product at current prices, IMF WEO / World Bank 2024." },
  { key: "gdpPerCapita", label: "GDP per capita", unit: "USD", format: "dollars", better: "higher",
    about: "GDP divided by population, current USD, IMF WEO / World Bank 2024." },
  { key: "lifeExpectancy", label: "Life expectancy", unit: "years", format: "oneDecimal", better: "higher",
    about: "Life expectancy at birth, World Bank WDI 2024." },
  { key: "literacy", label: "Literacy rate", unit: "% of adults", format: "oneDecimalPct", better: "higher",
    about: "Adult literacy rate, latest available year (UNESCO / World Bank)." },
  { key: "internet", label: "Internet users", unit: "% of population", format: "oneDecimalPct", better: "higher",
    about: "Individuals using the internet, ITU / World Bank, latest year." },
  { key: "unemployment", label: "Unemployment", unit: "% of labour force", format: "oneDecimalPct", better: "lower",
    about: "Unemployment rate, modelled ILO estimate, World Bank 2024." },
  { key: "hdi", label: "Human Development Index", unit: "0-1 scale", format: "threeDecimal", better: "higher",
    about: "UNDP Human Development Index, 2023/24 report." }
];

export function countryByCode(code) {
  return COUNTRIES.find((c) => c.code === code) || null;
}

export function rankOf(code, metricKey) {
  const sorted = [...COUNTRIES].sort((a, b) => b[metricKey] - a[metricKey]);
  return sorted.findIndex((c) => c.code === code) + 1;
}

export function totals() {
  const pop = COUNTRIES.reduce((s, c) => s + c.population, 0);
  const gdp = COUNTRIES.reduce((s, c) => s + c.gdp, 0);
  const area = COUNTRIES.reduce((s, c) => s + c.area, 0);
  return { population: pop, gdp, area, countries: COUNTRIES.length };
}
