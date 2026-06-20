export function saveBoard(state) {
  localStorage.setItem('ojt-kanban', JSON.stringify(state));
}

export function loadBoard() {
  try {
    const raw = localStorage.getItem('ojt-kanban');
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
