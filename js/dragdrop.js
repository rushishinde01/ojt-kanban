import { state, setState } from './state.js';
import { renderBoard } from './render.js';

// Counter per column to handle dragenter/dragleave flicker on nested elements
const dragEnterCounters = new Map();

export function initDragDrop() {
  document.addEventListener('dragstart', onDragStart);
  document.addEventListener('dragover', onDragOver);
  document.addEventListener('dragenter', onDragEnter);
  document.addEventListener('dragleave', onDragLeave);
  document.addEventListener('drop', onDrop);
  document.addEventListener('dragend', onDragEnd);
}

function getColumnEl(target) {
  return target.closest('[data-column-id]');
}

function getCardEl(target) {
  return target.closest('[data-card-id]');
}

function onDragStart(event) {
  const cardEl = getCardEl(event.target);
  if (!cardEl) return;

  setState({
    draggedCardId: cardEl.dataset.cardId,
    dragSourceColumnId: cardEl.dataset.columnId,
  });

  cardEl.classList.add('dragging');
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', cardEl.dataset.cardId);
}

function onDragOver(event) {
  const columnEl = getColumnEl(event.target);
  if (!columnEl) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = 'move';
}

function onDragEnter(event) {
  const columnEl = getColumnEl(event.target);
  if (!columnEl) return;
  event.preventDefault();

  const id = columnEl.dataset.columnId;
  dragEnterCounters.set(id, (dragEnterCounters.get(id) ?? 0) + 1);
  columnEl.classList.add('drag-over');
}

function onDragLeave(event) {
  const columnEl = getColumnEl(event.target);
  if (!columnEl) return;

  const id = columnEl.dataset.columnId;
  const count = (dragEnterCounters.get(id) ?? 1) - 1;
  dragEnterCounters.set(id, count);

  if (count <= 0) {
    dragEnterCounters.delete(id);
    columnEl.classList.remove('drag-over');
  }
}

function onDrop(event) {
  event.preventDefault();

  const targetColumnEl = getColumnEl(event.target);
  if (!targetColumnEl) return;

  // Clean up counter and highlight for this column
  const targetId = targetColumnEl.dataset.columnId;
  dragEnterCounters.delete(targetId);
  targetColumnEl.classList.remove('drag-over');

  const { draggedCardId, dragSourceColumnId } = state;
  if (!draggedCardId || !dragSourceColumnId) return;

  const targetColumnId = targetColumnEl.dataset.columnId;

  // Build updated columns: remove card from source, append to target
  const updatedColumns = state.columns.map((col) => {
    if (col.id === dragSourceColumnId) {
      return {
        ...col,
        cards: col.cards.filter((c) => c.id !== draggedCardId),
      };
    }
    if (col.id === targetColumnId) {
      const sourceCol = state.columns.find((c) => c.id === dragSourceColumnId);
      const card = sourceCol ? sourceCol.cards.find((c) => c.id === draggedCardId) : null;
      if (!card) return col;
      return { ...col, cards: [...col.cards, card] };
    }
    return col;
  });

  setState({ columns: updatedColumns });
  renderBoard();
}

function onDragEnd(event) {
  const cardEl = getCardEl(event.target);
  if (cardEl) {
    cardEl.classList.remove('dragging');
  }

  // Reset counters and remove all drag-over highlights
  dragEnterCounters.clear();
  document.querySelectorAll('.drag-over').forEach((el) => {
    el.classList.remove('drag-over');
  });

  setState({ draggedCardId: null, dragSourceColumnId: null });
}
