import { z } from 'zod';
import { observationSchema, requestJson, variableSchema } from './data';
import { element, escapeHtml, timestamp } from './ui';
import { countLabel, lineChart, seriesTable } from './charts';
import type { SeriesPoint } from './charts';

const sourceSchema = z.object({ updated: z.string(), source: z.string() });
const resultSchema = z.object({
  data: z.array(z.object({ key: z.array(z.string()).nonempty(), values: z.tuple([observationSchema]) })).nonempty(),
  metadata: z.tuple([sourceSchema]).rest(sourceSchema),
});
const birthMetadataSchema = z.object({ variables: z.tuple([variableSchema, variableSchema]) });
const trafficMetadataSchema = z.object({ variables: z.tuple([variableSchema, variableSchema, variableSchema]) });
type PxResult = z.infer<typeof resultSchema>;
type Variable = z.infer<typeof variableSchema>;
interface Category { code: string; label: string }
interface Selection { code: string; selection: { filter: 'item'; values: string[] } }
const birthsUrl = '/health-api/api/v1/en/Andmebaas/01Rahvastik/02Synnid/SR001.px';
const trafficUrl = '/health-api/api/v1/en/Andmebaas/07Terviseprofiilid/02MKKOV/LO01.px';

function categories(variable: Variable): Category[] {
  return variable.values.map((code, index) => {
    const label = variable.valueTexts[index];
    if (!label) throw new Error(`Missing label for ${variable.code}=${code}`);
    return { code, label };
  });
}
function selection(variable: Variable, values: string[]): Selection {
  if (values.length === 0 || !values.every(value => variable.values.includes(value))) throw new Error(`Invalid selection for ${variable.code}: ${JSON.stringify(values)}`);
  return { code: variable.code, selection: { filter: 'item', values } };
}
async function observations(url: string, query: Selection[]): Promise<PxResult> {
  return requestJson(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query, response: { format: 'json' } }) }, resultSchema);
}
function valueFor(result: PxResult, key: readonly string[]): number | null {
  const row = result.data.find(row => row.key.length === key.length && row.key.every((value, index) => value === key[index]));
  if (!row) throw new Error(`Observation missing for ${JSON.stringify(key)}`);
  return row.values[0];
}
export async function loadBirths(): Promise<void> {
  const status = element('births-status', HTMLParagraphElement);
  const button = element('births-refresh', HTMLButtonElement);
  const content = element('births-content', HTMLDivElement);
  button.disabled = true;
  content.hidden = true;
  status.className = 'status';
  status.textContent = 'Loading historical birth counts…';
  try {
    const metadata = await requestJson(birthsUrl, { method: 'GET' }, birthMetadataSchema);
    const [year, vitality] = metadata.variables;
    if (year.code !== 'Aasta' || vitality.code !== 'Elulisus' || vitality.valueTexts[vitality.values.indexOf('1')] !== 'Live birth') throw new Error('SR001 dimensions changed; expected year and live births (code 1)');
    const years = categories(year).filter(year => /^\d{4}$/.test(year.label));
    const result = await observations(birthsUrl, [selection(year, years.map(year => year.code)), selection(vitality, ['1'])]);
    const points = years.map(year => ({ label: year.label, value: valueFor(result, [year.code, '1']) }));
    const first = points[0];
    const latest = points.at(-1);
    const previous = points.at(-2);
    if (!first || !latest || !previous) throw new Error('SR001 did not return enough annual observations');
    const change = latest.value === null || previous.value === null || previous.value === 0 ? null : (latest.value / previous.value - 1) * 100;
    element('births-stats', HTMLDivElement).innerHTML = `<div class="stat"><strong>${countLabel(latest.value)}</strong><span>live births in ${escapeHtml(latest.label)}</span></div><div class="stat"><strong>${change === null ? 'Not available' : `${change > 0 ? '+' : ''}${change.toFixed(1)}%`}</strong><span>change from ${escapeHtml(previous.label)}</span></div><div class="stat"><strong>${first.label}–${latest.label}</strong><span>annual series</span></div>`;
    element('births-chart', HTMLDivElement).innerHTML = lineChart(points, 'Annual live births registered in Estonia');
    element('births-table', HTMLDivElement).innerHTML = seriesTable(points, 'Annual live births — SR001', 'Live births');
    const source = result.metadata[0];
    status.textContent = `${source.source} · table updated ${timestamp(source.updated)}`;
    content.hidden = false;
  } catch (error) {
    if (!(error instanceof Error)) throw error;
    status.className = 'status error';
    status.textContent = `Could not load birth observations: ${error.message}`;
  } finally {
    button.disabled = false;
  }
}
function renderTraffic(result: PxResult, years: Category[], counties: Category[], indicator: Category, year: string): void {
  const points: SeriesPoint[] = years.map(year => ({ label: year.label, value: valueFor(result, ['0', year.code, indicator.code]) }));
  element('traffic-trend-title', HTMLHeadingElement).textContent = `${indicator.label} · Estonia`;
  element('traffic-trend', HTMLDivElement).innerHTML = lineChart(points, `${indicator.label}, Estonia`);
  element('traffic-trend-table', HTMLDivElement).innerHTML = seriesTable(points, `${indicator.label} — national annual counts`, 'Count');
  const rows = counties.map(county => ({ label: county.label, value: valueFor(result, [county.code, year, indicator.code]) })).sort((a, b) => {
    if (a.value === null) return b.value === null ? 0 : 1;
    if (b.value === null) return -1;
    return b.value - a.value;
  });
  const maximum = Math.max(1, ...rows.flatMap(row => row.value === null ? [] : [row.value]));
  element('traffic-counties-title', HTMLHeadingElement).textContent = `${indicator.label} · ${year}`;
  element('traffic-counties', HTMLDivElement).innerHTML = rows.map(row => `<div><div class="bar-label"><span>${escapeHtml(row.label)}</span><b>${countLabel(row.value)}</b></div><div class="track" role="img" aria-label="${escapeHtml(row.label)}: ${countLabel(row.value)}">${row.value === null ? '' : `<div class="fill" style="width:${row.value / maximum * 100}%"></div>`}</div></div>`).join('');
}
export async function loadTraffic(): Promise<void> {
  const status = element('traffic-status', HTMLParagraphElement);
  const button = element('traffic-refresh', HTMLButtonElement);
  const content = element('traffic-content', HTMLDivElement);
  const yearSelect = element('traffic-year', HTMLSelectElement);
  const indicatorSelect = element('traffic-indicator', HTMLSelectElement);
  button.disabled = true;
  yearSelect.disabled = true;
  indicatorSelect.disabled = true;
  content.hidden = true;
  status.className = 'status';
  status.textContent = 'Loading road-safety observations…';
  try {
    const metadata = await requestJson(trafficUrl, { method: 'GET' }, trafficMetadataSchema);
    const [municipality, year, indicator] = metadata.variables;
    if (municipality.code !== 'Haldusüksus' || year.code !== 'Aasta' || indicator.code !== 'Näitaja') throw new Error('LO01 dimensions changed; expected municipality, year and indicator');
    const counties = categories(municipality).filter(category => !category.label.startsWith('.') && category.label.endsWith(' county'));
    const years = categories(year);
    const indicators = categories(indicator).filter(category => ['0', '6', '7'].includes(category.code));
    if (indicators.length !== 3) throw new Error('LO01 is missing accident, injury or fatality indicators');
    const result = await observations(trafficUrl, [selection(municipality, ['0', ...counties.map(county => county.code)]), selection(year, years.map(year => year.code)), selection(indicator, indicators.map(indicator => indicator.code))]);
    const selectedYear = yearSelect.value;
    const selectedIndicator = indicatorSelect.value;
    yearSelect.innerHTML = years.map(year => `<option value="${escapeHtml(year.code)}">${escapeHtml(year.label)}</option>`).reverse().join('');
    indicatorSelect.innerHTML = indicators.map(indicator => `<option value="${escapeHtml(indicator.code)}">${escapeHtml(indicator.label)}</option>`).join('');
    if (years.some(year => year.code === selectedYear)) yearSelect.value = selectedYear;
    if (indicators.some(indicator => indicator.code === selectedIndicator)) indicatorSelect.value = selectedIndicator;
    const render = (): void => {
      const selected = indicators.find(indicator => indicator.code === indicatorSelect.value);
      if (!selected) throw new Error(`Invalid traffic indicator: ${indicatorSelect.value}`);
      renderTraffic(result, years, counties, selected, yearSelect.value);
    };
    yearSelect.onchange = render;
    indicatorSelect.onchange = render;
    render();
    status.textContent = `${result.metadata[0].source} · table updated ${timestamp(result.metadata[0].updated)}`;
    content.hidden = false;
    yearSelect.disabled = false;
    indicatorSelect.disabled = false;
  } catch (error) {
    if (!(error instanceof Error)) throw error;
    status.className = 'status error';
    status.textContent = `Could not load road-safety observations: ${error.message}`;
  } finally {
    button.disabled = false;
  }
}
element('births-refresh', HTMLButtonElement).addEventListener('click', loadBirths);
element('traffic-refresh', HTMLButtonElement).addEventListener('click', loadTraffic);
