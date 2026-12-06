/** Equal-height rows at each viewport, preserving every original image edge. */
export function layoutGallery(grid: HTMLElement, compact = false) {
  const all = Array.from(grid.querySelectorAll<HTMLElement>('.photo'));
  const photos = all.filter(photo => getComputedStyle(photo).display !== 'none');
  const width = grid.clientWidth;
  if (!width) return;
  const gap = width < 600 ? 12 : 20;
  const target = width < 600 ? (compact ? 130 : 180) : (compact ? 180 : 285);
  const maxHeight = width < 600 ? 240 : 320;
  const ratio = (el: HTMLElement) => Number(el.dataset.ratio) || 1;
  const rows: HTMLElement[][] = [];
  let row: HTMLElement[] = [], sum = 0;
  for (const photo of photos) {
    const next = sum + ratio(photo);
    const currentError = row.length ? Math.abs((width - gap * (row.length - 1)) / sum - target) : Infinity;
    const nextError = Math.abs((width - gap * row.length) / next - target);
    if (row.length && next * target + gap * row.length > width && currentError < nextError) {
      rows.push(row); row = []; sum = 0;
    }
    row.push(photo); sum += ratio(photo);
    if (sum * target + gap * (row.length - 1) >= width) { rows.push(row); row = []; sum = 0; }
  }
  if (row.length) rows.push(row);
  const fragments: HTMLElement[] = [];
  for (let index = 0; index < rows.length; index++) {
    const items = rows[index];
    const total = items.reduce((sum, photo) => sum + ratio(photo), 0);
    const natural = (width - gap * (items.length - 1) - 1) / total;
    const height = Math.min(natural, maxHeight, index === rows.length - 1 ? target : Infinity);
    const wrapper = document.createElement('div');
    wrapper.className = 'photo-row';
    wrapper.style.gap = `${gap}px`;
    fragments.push(wrapper);
    for (const photo of items) {
      photo.style.width = `${height * ratio(photo)}px`;
      photo.style.setProperty('--photo-height', `${height}px`);
      wrapper.append(photo);
    }
  }
  grid.replaceChildren(...fragments, ...all.filter(photo => !photos.includes(photo)));
  grid.dataset.layout = 'ready';
}
