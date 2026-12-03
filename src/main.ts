import { element, escapeHtml, timestamp, numberLabel } from './ui';
import { loadBirths, loadTraffic } from './trends';
import { chargingSchema, chargingSites, housingDataSchema, housingMetadataSchema, housingUrl, requestJson } from './data';
import type { HousingData, HousingMetadata } from './data';

function observation(data: HousingData, sex: string, settlement: string, measure: string): number | null {
  const row = data.data.find(row => row.key[0] === sex && row.key[1] === settlement && row.key[2] === measure);
  if (!row) throw new Error(`Housing observation missing: sex=${sex}, settlement=${settlement}, measure=${measure}`);
  const value = row.values[0];
  if (value !== null && value > (measure === '5' ? 10 : 100)) throw new Error(`Housing observation out of range: ${value}`);
  return value;
}
function renderHousing(data: HousingData, metadata: HousingMetadata, sex: string): void {
  const [, settlement] = metadata.variables;
  const rows = settlement.values.map((code, index) => {
    const name = settlement.valueTexts[index];
    if (!name) throw new Error(`Settlement label missing: ${code}`);
    return { name, mean: observation(data, sex, code, '5'), percentages: ['1', '2', '3', '4'].map(measure => observation(data, sex, code, measure)) };
  });
  element('housing-means', HTMLDivElement).innerHTML = rows.map(row => `<div><div class="bar-label"><span>${escapeHtml(row.name)}</span><b>${numberLabel(row.mean, 2)}</b></div><div class="track" role="img" aria-label="${escapeHtml(row.name)}: ${numberLabel(row.mean, 2)} out of 10">${row.mean === null ? '' : `<div class="fill" style="width:${row.mean * 10}%"></div>`}</div></div>`).join('');
  element('housing-distribution', HTMLDivElement).innerHTML = rows.map(row => `<div><div class="bar-label">${escapeHtml(row.name)}</div><div class="stack">${row.percentages.map((value, index) => value === null ? '<span>Not published</span>' : `<span class="score-${index + 1}" style="width:${value}%;flex-shrink:1" role="img" aria-label="${['0–3', '4–7', '8–9', '10'][index]} points: ${value}%" title="${['0–3', '4–7', '8–9', '10'][index]} points: ${value}%"></span>`).join('')}</div></div>`).join('');
  element('housing-table', HTMLTableSectionElement).innerHTML = rows.map(row => `<tr><th scope="row">${escapeHtml(row.name)}</th><td>${numberLabel(row.mean, 2)}</td>${row.percentages.map(value => `<td>${numberLabel(value, 1)}</td>`).join('')}</tr>`).join('');
}
async function loadHousing(): Promise<void> {
  const button = element('housing-refresh', HTMLButtonElement);
  const status = element('housing-status', HTMLParagraphElement);
  const select = element('housing-sex', HTMLSelectElement);
  const content = element('housing-content', HTMLDivElement);
  button.disabled = true;
  select.disabled = true;
  content.hidden = true;
  status.className = 'status';
  status.textContent = 'Loading survey observations…';
  try {
    const metadata = await requestJson(housingUrl, { method: 'GET' }, housingMetadataSchema);
    const [sex, settlement, measure] = metadata.variables;
    if (sex.code !== 'Sugu' || settlement.code !== 'Asulatüüp' || !['1', '2', '3', '4', '5'].every(code => measure.values.includes(code))) {
      throw new Error('EPSU2724 dimensions changed; expected sex, settlement type and five housing satisfaction measures');
    }
    const body = JSON.stringify({ query: metadata.variables.map(variable => ({ code: variable.code, selection: { filter: 'item', values: variable.values } })), response: { format: 'json' } });
    const data = await requestJson(housingUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body }, housingDataSchema);
    const selected = select.value;
    select.innerHTML = sex.values.map((value, index) => `<option value="${escapeHtml(value)}">${escapeHtml(sex.valueTexts[index]!)}</option>`).join('');
    if (sex.values.includes(selected)) select.value = selected;
    select.onchange = () => renderHousing(data, metadata, select.value);
    renderHousing(data, metadata, select.value);
    const source = data.metadata[0];
    if (!source) throw new Error('Housing response is missing its source and update date');
    status.textContent = `Survey 2024/2025 · ${source.source} · table updated ${timestamp(source.updated)}`;
    content.hidden = false;
    select.disabled = false;
  } catch (error) {
    if (!(error instanceof Error)) throw error;
    status.className = 'status error';
    status.textContent = `Could not load housing observations: ${error.message}`;
  } finally {
    button.disabled = false;
  }
}
async function loadCharging(): Promise<void> {
  const button = element('charging-refresh', HTMLButtonElement);
  const status = element('charging-status', HTMLParagraphElement);
  const content = element('charging-content', HTMLDivElement);
  button.disabled = true;
  content.hidden = true;
  status.className = 'status';
  status.textContent = 'Loading charging locations…';
  try {
    const data = await requestJson('/charging-api/reporting/datex/ee/locations', { method: 'GET' }, chargingSchema);
    const sites = chargingSites(data);
    const points = sites.reduce((sum, site) => sum + site.points, 0);
    const highestPower = Math.max(...sites.map(site => site.maxPowerKw));
    element('charging-stats', HTMLDivElement).innerHTML = `<div class="stat"><strong>${sites.length}</strong><span>published locations</span></div><div class="stat"><strong>${points}</strong><span>charging points</span></div><div class="stat"><strong>${highestPower} kW</strong><span>highest station rating</span></div>`;
    const maximum = Math.max(...sites.map(site => site.points));
    element('charging-chart', HTMLDivElement).innerHTML = sites.map(site => `<div><div class="bar-label"><span>${escapeHtml(site.name)}</span><b>${site.points} points</b></div><div class="track" role="img" aria-label="${escapeHtml(site.name)}: ${site.points} charging points"><div class="fill" style="width:${site.points / maximum * 100}%"></div></div></div>`).join('');
    element('charging-table', HTMLTableSectionElement).innerHTML = sites.map(site => `<tr><th scope="row">${escapeHtml(site.name)}</th><td>${escapeHtml(site.address)}</td><td>${site.points}</td><td>${site.maxPowerKw} kW</td><td>${site.latitude.toFixed(5)}, ${site.longitude.toFixed(5)}</td></tr>`).join('');
    status.textContent = `Feed published ${timestamp(data.payload.aegiEnergyInfrastructureTablePublication.publicationTime)}`;
    content.hidden = false;
  } catch (error) {
    if (!(error instanceof Error)) throw error;
    status.className = 'status error';
    status.textContent = `Could not load charging observations: ${error.message}`;
  } finally {
    button.disabled = false;
  }
}
element('housing-refresh', HTMLButtonElement).addEventListener('click', loadHousing);
element('charging-refresh', HTMLButtonElement).addEventListener('click', loadCharging);
void loadHousing();
void loadCharging();

void loadBirths();
void loadTraffic();
