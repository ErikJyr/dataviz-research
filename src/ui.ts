export function element<T extends HTMLElement>(id: string, type: { new(): T }): T {
  const node = document.getElementById(id);
  if (!(node instanceof type)) throw new Error(`Missing page element #${id}`);
  return node;
}
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, character => {
    switch (character) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      case "'": return '&#39;';
      default: throw new Error(`Unexpected escape character: ${character}`);
    }
  });
}
export function timestamp(value: string): string {
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Tallinn' }).format(new Date(value)) + ' (Tallinn)';
}
export function numberLabel(value: number | null, digits: number): string {
  return value === null ? 'Not published' : value.toFixed(digits);
}
