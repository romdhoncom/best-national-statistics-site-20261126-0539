// Views for Statistik Indonesia — one renderer per section. Each renderer
// returns HTML; its mount() wires the charts and controls after the HTML is
// in the page, so every button, search box and chart actually works.

import DATA from './data.js';
import { barChart, lineChart, donutChart } from './charts.js';

const PALETTE = ['#0b6e4f', '#149a6d', '#f2a541', '#2e7fa8', '#c4562f', '#7d5ba6'];

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function cards(items) {
  return '<div class="cards">' + items.map((c) => `
    <article class="card">
      <div class="label">${esc(c.label)}</div>
      <div class="value">${esc(c.value)}</div>
      <div class="meta">${esc(c.year)} · ${esc(c.source)}</div>
      ${c.note ? `<p class="note">${esc(c.note)}</p>` : ''}
    </article>`).join('') + '</div>';
}

function sourceLine(source) {
  return `<p class="source">Source: <b>${esc(source)}</b>. Figures checked 26 November 2026.</p>`;
}

function legend(items) {
  return '<ul class="legend">' + items.map((d, i) => `
    <li><span><span class="sw" style="background:${PALETTE[i % PALETTE.length]}"></span>${esc(d.label)}</span><b>${d.value}%</b></li>`).join('') + '</ul>';
}

// --- Overview -------------------------------------------------------------

export function overview() {
  const html = `
    <h2>Indonesia at a glance</h2>
    <p class="lede">The world’s fourth most populous country and Southeast Asia’s largest
    economy — <b>283.5 million people</b> and a <b>US$ 1.40 trillion</b> economy in
    2024. This site gathers the country’s headline statistics in one place:
    population, economy, health, education and environment, each figure with
    the source that published it and the year it covers.</p>
    ${cards(DATA.key)}
    <div class="two">
      <section class="panel">
        <h3>GDP growth, 2015–2024</h3>
        <p class="sub">Annual change in real GDP, percent. Click a bar to see the year.</p>
        <canvas id="growth-chart"></canvas>
        <p class="detail" id="growth-detail"></p>
        ${sourceLine('BPS — Statistics Indonesia')}
      </section>
      <section class="panel">
        <h3>Poverty is falling</h3>
        <p class="sub">Share of the population below the national poverty line, percent.</p>
        <canvas id="poverty-chart"></canvas>
        ${sourceLine('BPS — Statistics Indonesia')}
      </section>
    </div>
    <section class="panel">
      <h3>Where every number comes from</h3>
      <ul class="sources">
        ${DATA.sources.map((s) => `<li><span class="name">${esc(s.name)}</span> <span class="url">(${esc(s.url)})</span><br>${esc(s.note)}</li>`).join('')}
      </ul>
    </section>`;
  return { html, mount(root) { mountOverview(root); } };
}

function mountOverview(root) {
  const detail = root.querySelector('#growth-detail');
  barChart(root.querySelector('#growth-chart'), DATA.economy.growth, {
    unit: 'pct',
    format: (v) => v.toFixed(2) + '%',
    onSelect(i) {
      const d = DATA.economy.growth[i];
      detail.textContent = `In ${d.year} Indonesia’s economy ${d.value < 0 ? 'shrank' : 'grew'} by ${d.value.toFixed(2)}% (BPS).`;
    },
  });
  lineChart(root.querySelector('#poverty-chart'), DATA.economy.poverty, {
    unit: 'pct',
    format: (v) => v.toFixed(2) + '%',
  });
}

// --- Population -----------------------------------------------------------

export function population() {
  const html = `
    <h2>Population</h2>
    <p class="lede">Indonesia’s population passed <b>283 million</b> in 2024 and is still
    growing, though more slowly than a decade ago. More than half the country
    now lives in towns and cities, and the median Indonesian is under 30.</p>
    ${cards(DATA.population.facts)}
    <section class="panel">
      <h3>Population, 2015–2024</h3>
      <p class="sub">Total population, million people. Pick a range to zoom the chart.</p>
      <div class="controls" role="group" aria-label="Chart range">
        <button type="button" data-range="all" aria-pressed="true">2015–2024</button>
        <button type="button" data-range="early" aria-pressed="false">2015–2019</button>
        <button type="button" data-range="late" aria-pressed="false">2020–2024</button>
      </div>
      <canvas id="pop-chart"></canvas>
      <p class="source">${esc(DATA.population.censusNote)}</p>
      ${sourceLine(DATA.population.trendSource)}
    </section>
    <div class="two">
      <section class="panel">
        <h3>Age structure</h3>
        <p class="sub">Share of the population by age group, 2024.</p>
        <canvas id="age-chart"></canvas>
        ${legend(DATA.population.age)}
        ${sourceLine(DATA.population.ageSource)}
      </section>
      <section class="panel">
        <h3>Most populous provinces</h3>
        <p class="sub">Search the table, or sort it by name or by population.</p>
        <div class="controls">
          <input type="search" id="prov-search" placeholder="Search a province…" aria-label="Search provinces">
          <button type="button" id="sort-name" aria-pressed="false">Name A–Z</button>
          <button type="button" id="sort-pop" aria-pressed="true">Population ↓</button>
        </div>
        <table class="data" id="prov-table">
          <thead><tr><th>Province</th><th>Capital</th><th class="num">Population (million)</th></tr></thead>
          <tbody></tbody>
        </table>
        <p class="source" id="prov-count"></p>
        ${sourceLine(DATA.population.provinceSource)}
      </section>
    </div>`;
  return { html, mount(root) { mountPopulation(root); } };
}

function mountPopulation(root) {
  const canvas = root.querySelector('#pop-chart');
  function draw(range) {
    let data = DATA.population.trend;
    if (range === 'early') data = data.slice(0, 5);
    if (range === 'late') data = data.slice(5);
    lineChart(canvas, data, { format: (v) => v.toFixed(1) + 'm' });
  }
  draw('all');
  root.querySelectorAll('[data-range]').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-range]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      draw(btn.dataset.range);
    });
  });
  donutChart(root.querySelector('#age-chart'), DATA.population.age);

  const tbody = root.querySelector('#prov-table tbody');
  const count = root.querySelector('#prov-count');
  const search = root.querySelector('#prov-search');
  const sortName = root.querySelector('#sort-name');
  const sortPop = root.querySelector('#sort-pop');
  let sort = 'pop';
  function renderRows() {
    const q = search.value.trim().toLowerCase();
    let rows = DATA.population.provinces.filter((p) => p.name.toLowerCase().includes(q));
    rows = rows.slice();
    if (sort === 'name') rows.sort((a, b) => a.name.localeCompare(b.name));
    else rows.sort((a, b) => b.pop - a.pop);
    tbody.innerHTML = rows.map((p) => `
      <tr><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td class="num">${p.pop.toFixed(1)}</td></tr>`).join('')
      || '<tr><td colspan="3">No province matches that search.</td></tr>';
    count.textContent = `Showing ${rows.length} of the 12 most populous of Indonesia's 38 provinces.`;
  }
  search.addEventListener('input', renderRows);
  sortName.addEventListener('click', () => {
    sort = 'name';
    sortName.setAttribute('aria-pressed', 'true');
    sortPop.setAttribute('aria-pressed', 'false');
    renderRows();
  });
  sortPop.addEventListener('click', () => {
    sort = 'pop';
    sortPop.setAttribute('aria-pressed', 'true');
    sortName.setAttribute('aria-pressed', 'false');
    renderRows();
  });
  renderRows();
}

// --- Economy ---------------------------------------------------------------

export function economy() {
  const html = `
    <h2>Economy</h2>
    <p class="lede">Southeast Asia’s largest economy grew <b>5.03%</b> in 2024, to
    <b>US$ 1,396 billion</b>. Manufacturing is the biggest sector, trade runs a
    surplus, and prices rose just 1.57% over the year.</p>
    ${cards(DATA.economy.trade)}
    <section class="panel">
      <h3>GDP, 2015–2024</h3>
      <p class="sub">Switch between the size of the economy and its growth rate.</p>
      <div class="controls" role="group" aria-label="Chart measure">
        <button type="button" data-measure="level" aria-pressed="true">GDP, US$ billion</button>
        <button type="button" data-measure="growth" aria-pressed="false">Growth, % per year</button>
      </div>
      <canvas id="gdp-chart"></canvas>
      <p class="source" id="gdp-source">Source: <b>World Bank WDI</b> — GDP in current US dollars.</p>
    </section>
    <div class="two">
      <section class="panel">
        <h3>What the economy is made of</h3>
        <p class="sub">Share of GDP by sector, 2024.</p>
        <canvas id="sector-chart"></canvas>
        ${legend(DATA.economy.sectors)}
        ${sourceLine(DATA.economy.sectorSource)}
      </section>
      <section class="panel">
        <h3>Poverty, 2022–2025</h3>
        <p class="sub">Share of the population below the national poverty line, percent.</p>
        <canvas id="pov-chart"></canvas>
        <p class="source">Urban poverty 6.66% and rural poverty 11.34% in September 2024.
        Poverty line: Rp 595,243 per capita per month. Gini ratio 0.379 (2024).</p>
        ${sourceLine(DATA.economy.povertySource)}
      </section>
    </div>`;
  return { html, mount(root) { mountEconomy(root); } };
}

function mountEconomy(root) {
  const canvas = root.querySelector('#gdp-chart');
  const src = root.querySelector('#gdp-source');
  function draw(measure) {
    if (measure === 'growth') {
      barChart(canvas, DATA.economy.growth, { unit: 'pct', format: (v) => v.toFixed(2) + '%' });
      src.innerHTML = 'Source: <b>BPS — Statistics Indonesia</b> — annual change in real GDP.';
    } else {
      barChart(canvas, DATA.economy.gdp, { format: (v) => '$' + v.toLocaleString('en-US') + 'B' });
      src.innerHTML = 'Source: <b>World Bank WDI</b> — GDP in current US dollars.';
    }
  }
  draw('level');
  root.querySelectorAll('[data-measure]').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-measure]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      draw(btn.dataset.measure);
    });
  });
  donutChart(root.querySelector('#sector-chart'), DATA.economy.sectors);
  lineChart(root.querySelector('#pov-chart'), DATA.economy.poverty, {
    unit: 'pct',
    format: (v) => v.toFixed(2) + '%',
  });
}

// --- Health ----------------------------------------------------------------

export function health() {
  const html = `
    <h2>Health</h2>
    <p class="lede">Indonesians live longer than ever: life expectancy reached
    <b>71.3 years</b> in 2024, up from 67.5 in 2005. Women outlive men by more
    than four years, and infant deaths keep falling — but maternal deaths and
    low health spending remain the weak spots.</p>
    ${cards(DATA.health.cards)}
    <section class="panel">
      <h3>Life expectancy by sex, 2024</h3>
      <p class="sub">Years at birth. The gap between women and men is 4.2 years.</p>
      <canvas id="life-chart"></canvas>
      ${sourceLine(DATA.health.lifeSource)}
    </section>`;
  return { html, mount(root) { mountHealth(root); } };
}

function mountHealth(root) {
  barChart(root.querySelector('#life-chart'), DATA.health.lifeBySex, {
    format: (v) => v.toFixed(1) + ' yrs',
  });
}

// --- Education -------------------------------------------------------------

export function education() {
  const html = `
    <h2>Education</h2>
    <p class="lede">A child starting school in Indonesia today can expect
    <b>13.3 years</b> of schooling, and adults average <b>8.7 years</b> — up from
    3.2 years in 1990. Primary school is effectively universal; the next
    challenge is what those years of schooling deliver.</p>
    ${cards(DATA.education.cards)}
    <section class="panel">
      <h3>Years of schooling, 2023</h3>
      <p class="sub">What adults hold today, and what a child entering school can expect.</p>
      <canvas id="school-chart"></canvas>
      ${sourceLine(DATA.education.schoolingSource)}
    </section>`;
  return { html, mount(root) { mountEducation(root); } };
}

function mountEducation(root) {
  barChart(root.querySelector('#school-chart'), DATA.education.schooling, {
    format: (v) => v.toFixed(1) + ' yrs',
  });
}

// --- Environment -----------------------------------------------------------

export function environment() {
  const html = `
    <h2>Environment</h2>
    <p class="lede">Indonesia is the world’s largest archipelago — more than 17,000 islands
    across 1.9 million km² — and holds some of the planet’s most important
    rainforest. Forests still cover almost half the land, but that share is
    shrinking, and fossil fuels still dominate the power mix.</p>
    ${cards(DATA.environment.cards)}
    <section class="panel">
      <h3>Reading the numbers</h3>
      <p>Forest cover is the share of land area under forest (World Bank, 2022).
      CO₂ is fossil-fuel emissions only, not land-use change — Indonesia’s
      forest fires and peat drainage add a large, variable amount on top
      (Global Carbon Budget, 2023). Renewables are the share of electricity
      generated from hydro, geothermal, solar, wind and biomass (Ember, 2023).
      Internet use is the World Bank’s estimate of individuals using the
      internet, 72.8% of the population in 2024.</p>
      ${sourceLine('World Bank WDI · Global Carbon Budget · Ember')}
    </section>`;
  return { html, mount() {} };
}
