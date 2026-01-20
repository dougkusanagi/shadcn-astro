export function renderComponent(html: string): HTMLElement {
  const div = document.createElement('div');
  div.innerHTML = html;
  return div;
}

export function mockAlpine(): void {
  // Mock Alpine.js for testing
  (globalThis as any).Alpine = {
    data: () => ({}),
    start: () => {},
  };
}