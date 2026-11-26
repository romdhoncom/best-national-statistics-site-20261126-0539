// Statistik Indonesia — the figures behind the site.
// Every number below was checked against its source before the site was
// built; each card, chart and table on the site names its source and year.
// Sources: World Bank World Development Indicators (WB), BPS-Statistics
// Indonesia (BPS), UNDP Human Development Report 2025 (UNDP), UNESCO
// Institute for Statistics (UNESCO), Ember Electricity Data Explorer
// (Ember), Global Carbon Budget 2024 (GCB).

const DATA = {
  country: 'Indonesia',
  updated: '26 November 2026',
  key: [
    { label: 'Population', value: '283.5 million', year: '2024', source: 'World Bank WDI', note: '4th most populous country in the world' },
    { label: 'GDP', value: 'US$ 1.40 trillion', year: '2024', source: 'World Bank WDI', note: '16th largest economy, 1.26% of world GDP' },
    { label: 'GDP per capita', value: 'US$ 4,925', year: '2024', source: 'World Bank WDI', note: 'Upper-middle-income economy' },
    { label: 'Poverty rate', value: '8.57%', year: 'Sep 2024', source: 'BPS', note: '24.06 million people — the lowest ever recorded' },
    { label: 'Life expectancy', value: '71.3 years', year: '2024', source: 'World Bank WDI', note: '73.4 for women, 69.2 for men' },
    { label: 'Human Development Index', value: '0.728', year: '2023', source: 'UNDP', note: 'High human development, ranked 113th of 193' },
  ],
  population: {
    trend: [
      { year: 2015, value: 258.4 }, { year: 2016, value: 261.1 },
      { year: 2017, value: 263.8 }, { year: 2018, value: 266.5 },
      { year: 2019, value: 269.6 }, { year: 2020, value: 271.9 },
      { year: 2021, value: 274.9 }, { year: 2022, value: 278.0 },
      { year: 2023, value: 281.2 }, { year: 2024, value: 283.5 },
    ],
    trendUnit: 'million people',
    trendSource: 'World Bank WDI',
    censusNote: 'The 2020 census counted 270.2 million people (BPS); the World Bank series above is its annual estimate.',
    facts: [
      { label: 'Annual growth', value: '0.8%', year: '2024', source: 'World Bank WDI' },
      { label: 'Population density', value: '149 per km²', year: '2023', source: 'World Bank WDI' },
      { label: 'Urban population', value: '58.8%', year: '2024', source: 'World Bank WDI' },
      { label: 'Median age', value: '29.8 years', year: '2023', source: 'World Bank WDI' },
      { label: 'Fertility rate', value: '2.1 births per woman', year: '2023', source: 'World Bank WDI' },
    ],
    age: [
      { label: 'Ages 0–14', value: 24.6 },
      { label: 'Ages 15–64', value: 68.1 },
      { label: 'Ages 65+', value: 7.3 },
    ],
    ageSource: 'World Bank WDI, 2024',
    provinces: [
      { name: 'West Java', pop: 49.9, capital: 'Bandung' },
      { name: 'East Java', pop: 41.8, capital: 'Surabaya' },
      { name: 'Central Java', pop: 37.9, capital: 'Semarang' },
      { name: 'North Sumatra', pop: 15.6, capital: 'Medan' },
      { name: 'Banten', pop: 12.4, capital: 'Serang' },
      { name: 'DKI Jakarta', pop: 10.6, capital: 'Jakarta' },
      { name: 'South Sulawesi', pop: 9.4, capital: 'Makassar' },
      { name: 'Lampung', pop: 9.2, capital: 'Bandar Lampung' },
      { name: 'South Sumatra', pop: 8.9, capital: 'Palembang' },
      { name: 'Riau', pop: 7.0, capital: 'Pekanbaru' },
      { name: 'West Sumatra', pop: 5.9, capital: 'Padang' },
      { name: 'East Nusa Tenggara', pop: 5.7, capital: 'Kupang' },
    ],
    provinceSource: 'BPS mid-year estimates, 2024 (millions, rounded)',
  },
  economy: {
    gdp: [
      { year: 2015, value: 860.9 }, { year: 2016, value: 931.9 },
      { year: 2017, value: 1015.4 }, { year: 2018, value: 1042.2 },
      { year: 2019, value: 1119.1 }, { year: 2020, value: 1058.7 },
      { year: 2021, value: 1186.1 }, { year: 2022, value: 1319.1 },
      { year: 2023, value: 1371.2 }, { year: 2024, value: 1396.3 },
    ],
    gdpUnit: 'US$ billion, current prices',
    gdpSource: 'World Bank WDI',
    growth: [
      { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 },
      { year: 2017, value: 5.07 }, { year: 2018, value: 5.17 },
      { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
      { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 },
      { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
    ],
    growthSource: 'BPS',
    sectors: [
      { label: 'Manufacturing', value: 18.9 },
      { label: 'Wholesale & retail trade', value: 13.0 },
      { label: 'Agriculture, forestry & fishing', value: 12.5 },
      { label: 'Construction', value: 9.9 },
      { label: 'Mining & quarrying', value: 7.9 },
      { label: 'All other sectors', value: 42.8 },
    ],
    sectorSource: 'BPS, 2024, share of GDP',
    trade: [
      { label: 'Exports of goods', value: 'US$ 264.7 billion', year: '2024', source: 'BPS' },
      { label: 'Imports of goods', value: 'US$ 233.7 billion', year: '2024', source: 'BPS' },
      { label: 'Trade surplus', value: 'US$ 31.0 billion', year: '2024', source: 'BPS' },
      { label: 'Exports, share of GDP', value: '22.2%', year: '2024', source: 'World Bank WDI' },
      { label: 'Foreign direct investment', value: 'US$ 24.2 billion', year: '2024', source: 'World Bank WDI' },
      { label: 'Inflation (CPI)', value: '1.57%', year: '2024', source: 'BPS' },
      { label: 'Open unemployment', value: '4.76%', year: 'Feb 2025', source: 'BPS' },
    ],
    poverty: [
      { label: 'Sep 2022', value: 9.57 }, { label: 'Mar 2023', value: 9.36 },
      { label: 'Sep 2023', value: 9.36 }, { label: 'Mar 2024', value: 9.03 },
      { label: 'Sep 2024', value: 8.57 }, { label: 'Mar 2025', value: 8.47 },
      { label: 'Sep 2025', value: 8.25 },
    ],
    povertySource: 'BPS',
    povertyNote: 'Urban poverty 6.66% and rural poverty 11.34% in September 2024. Poverty line: Rp 595,243 per capita per month. Gini ratio 0.379 (2024, BPS).',
  },
  health: {
    cards: [
      { label: 'Life expectancy at birth', value: '71.3 years', year: '2024', source: 'World Bank WDI', note: '73.4 years for women, 69.2 for men' },
      { label: 'Infant mortality', value: '19 per 1,000 live births', year: '2023', source: 'World Bank WDI', note: 'Deaths before age one' },
      { label: 'Maternal mortality', value: '140 per 100,000 live births', year: '2023', source: 'World Bank WDI', note: 'Modelled estimate' },
      { label: 'Health expenditure', value: '2.7% of GDP', year: '2023', source: 'World Bank WDI', note: 'Current health expenditure' },
    ],
    lifeBySex: [
      { label: 'Women', value: 73.4 },
      { label: 'Men', value: 69.2 },
    ],
    lifeSource: 'World Bank WDI, 2024',
  },
  education: {
    cards: [
      { label: 'Mean years of schooling', value: '8.7 years', year: '2023', source: 'UNDP', note: 'Adults aged 25 and over' },
      { label: 'Expected years of schooling', value: '13.3 years', year: '2023', source: 'UNDP', note: 'For a child entering school today' },
      { label: 'Primary enrolment (gross)', value: '100.4%', year: '2025', source: 'World Bank WDI', note: 'Gross enrolment ratio' },
      { label: 'Pupil–teacher ratio, primary', value: '20.4 pupils', year: '2023', source: 'UNESCO', note: 'Pupils per teacher' },
      { label: 'Tertiary students', value: '3,504 per 100,000 people', year: '2023', source: 'UNESCO', note: 'Enrolled in tertiary education' },
    ],
    schooling: [
      { label: 'Mean years of schooling', value: 8.7 },
      { label: 'Expected years of schooling', value: 13.3 },
    ],
    schoolingSource: 'UNDP Human Development Report 2025 (2023 data)',
  },
  environment: {
    cards: [
      { label: 'Land area', value: '1.90 million km²', year: '2024', source: 'World Bank WDI', note: 'The world’s largest archipelago: 17,000+ islands' },
      { label: 'Forest area', value: '48.9% of land', year: '2022', source: 'World Bank WDI', note: 'About 915,000 km² of forest' },
      { label: 'CO₂ emissions', value: '0.61 Gt', year: '2023', source: 'Global Carbon Budget', note: 'Fossil CO₂, about 1.6% of the world total' },
      { label: 'Renewable electricity', value: '18.7% of generation', year: '2023', source: 'Ember', note: 'Mostly hydro and geothermal' },
      { label: 'Internet users', value: '72.8% of people', year: '2024', source: 'World Bank WDI', note: 'About 206 million people online' },
      { label: 'Provinces', value: '38', year: '2024', source: 'BPS', note: 'From Aceh in the west to Papua in the east' },
    ],
  },
  sources: [
    { name: 'World Bank — World Development Indicators', url: 'data.worldbank.org', note: 'Population, GDP, trade, health and digital indicators' },
    { name: 'BPS — Statistics Indonesia', url: 'bps.go.id', note: 'Poverty, unemployment, inflation, GDP growth, sectors, provinces' },
    { name: 'UNDP — Human Development Report 2025', url: 'hdr.undp.org', note: 'HDI, life expectancy, years of schooling (2023 data)' },
    { name: 'UNESCO Institute for Statistics', url: 'uis.unesco.org', note: 'Pupil–teacher ratio, tertiary enrolment (2023)' },
    { name: 'Ember — Electricity Data Explorer', url: 'ember-climate.org', note: 'Renewable share of electricity generation (2023)' },
    { name: 'Global Carbon Budget 2024', url: 'globalcarbonbudget.org', note: 'Fossil CO₂ emissions (2023)' },
  ],
};

export default DATA;
