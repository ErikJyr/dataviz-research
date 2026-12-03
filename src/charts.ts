import { escapeHtml } from './ui';

export interface SeriesPoint {
  label: string;
  value: number | null;
}
export function countLabel(value: number | null): string {
  return value === null ? 'Not published' : value.toLocaleString('en-GB');
}
export function lineChart(points: readonly SeriesPoint[], label: string): string {
  const published = points.flatMap(point => point.value === null ? [] : [point.value]);
  if (published.length === 0 || points.length < 2) throw new Error(`Not enough published observations for ${label}`);
  const maximum = Math.max(...published);
  const ceiling = maximum === 0 ? 1 : Math.ceil(maximum / 5) * 5;
  const x = (index: number): number => 66 + index / (points.length - 1) * 620;
  const y = (value: number): number => 240 - value / ceiling * 210;
  const path = points.map((point, index) => point.value === null ? '' : `${index === 0 || points[index - 1]?.value === null ? 'M' : 'L'}${x(index)},${y(point.value)}`).join(' ');
  const ticks = [0, ceiling / 2, ceiling];
  return `<svg class="line-chart" viewBox="0 0 720 285" role="img" aria-label="${escapeHtml(label)}. Exact values are in the table below.">
    ${ticks.map(value => `<line x1="66" x2="686" y1="${y(value)}" y2="${y(value)}" class="grid-line"/><text x="56" y="${y(value) + 4}" text-anchor="end">${countLabel(value)}</text>`).join('')}
    <path d="${path}" class="trend-line"/>
    ${points.map((point, index) => point.value === null ? '' : `<circle cx="${x(index)}" cy="${y(point.value)}" r="3" class="trend-dot"><title>${escapeHtml(point.label)}: ${countLabel(point.value)}</title></circle>`).join('')}
    ${points.filter((_, index) => index % Math.ceil((points.length - 1) / 4) === 0 || index === points.length - 1).map(point => `<text x="${x(points.indexOf(point))}" y="270" text-anchor="middle">${escapeHtml(point.label)}</text>`).join('')}
  </svg>`;
}
export function seriesTable(points: readonly SeriesPoint[], caption: string, valueHeading: string): string {
  return `<table><caption>${escapeHtml(caption)}</caption><thead><tr><th scope="col">Year</th><th scope="col">${escapeHtml(valueHeading)}</th></tr></thead><tbody>${points.map(point => `<tr><th scope="row">${escapeHtml(point.label)}</th><td>${countLabel(point.value)}</td></tr>`).join('')}</tbody></table>`;
}
