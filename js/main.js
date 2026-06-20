import { state, setState } from './state.js';
import { renderBoard, renderAddForm, renderEditForm } from './render.js';
import { loadBoard } from './storage.js';
import { initDragDrop } from './dragdrop.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Load persisted state — reset any in-flight drag state from previous session
  const saved = loadBoard();
  if (saved && Array.isArray(saved.columns)) {
    setState({
      ...saved,
      draggedCardId: null,
      dragSourceColumnId: null,
    });
  }

  // 2. Render initial board
  renderBoard();

  // 3. Initialise drag and drop
  initDragDrop();

  // 4. Bind all event listeners via delegation
  document.addEventListener('click', onDocumentClick);
  document.addEventListener('keydown', onDocumentKeydown);
});

function onDocumentClick(event) {
  const target = event.target;
  const actionEl = target.dataset.action ? target : target.closest('[data-action]');
  if (!actionEl) return;

  const action = actionEl.dataset.action;
  const columnId = actionEl.dataset.columnId;
  const cardId = actionEl.dataset.cardId;

  switch (action) {
    case 'add-card':
      handleShowAddForm(columnId);
      break;
    case 'save-add':
      handleSaveAdd(columnId);
      break;
    case 'cancel-add':
      renderBoard();
      break;
    case 'delete':
      handleDeleteCard(cardId, columnId);
      break;
    case 'edit':
      handleShowEditForm(cardId, columnId);
      break;
    case 'save-edit':
      handleSaveEdit(cardId, columnId);
      break;
    case 'cancel-edit':
      renderBoard();
      break;
  }
}

function onDocumentKeydown(event) {
  if (event.key === 'Escape') {
    const openForm = document.querySelector('[data-form]');
    if (openForm) renderBoard();
  }
}

// ─── Add card ────────────────────────────────────────────────────────────────

function handleShowAddForm(columnId) {
  renderBoard();
  renderAddForm(columnId);
}

function handleSaveAdd(columnId) {
  const titleInput = document.getElementById(`add-title-${columnId}`);
  const descTextarea = document.getElementById(`add-desc-${columnId}`);
  const errorEl = document.getElementById(`add-title-error-${columnId}`);

  if (!titleInput) return;

  const title = titleInput.value.trim();

  if (!title) {
    errorEl.classList.add('visible');
    titleInput.focus();
    return;
  }

  errorEl.classList.remove('visible');

  const newCard = {
    id: `card-${Date.now()}`,
    title,
    description: descTextarea ? descTextarea.value.trim() : '',
  };

  const updatedColumns = state.columns.map((col) => {
    if (col.id !== columnId) return col;
    return { ...col, cards: [...col.cards, newCard] };
  });

  setState({ columns: updatedColumns });
  renderBoard();
}

// ─── Delete card ──────────────────────────────────────────────────────────────

function handleDeleteCard(cardId, columnId) {
  const updatedColumns = state.columns.map((col) => {
    if (col.id !== columnId) return col;
    return { ...col, cards: col.cards.filter((c) => c.id !== cardId) };
  });

  setState({ columns: updatedColumns });
  renderBoard();
}

// ─── Edit card ────────────────────────────────────────────────────────────────

function handleShowEditForm(cardId, columnId) {
  const col = state.columns.find((c) => c.id === columnId);
  if (!col) return;
  const card = col.cards.find((c) => c.id === cardId);
  if (!card) return;
  renderEditForm(card, columnId);
}

function handleSaveEdit(cardId, columnId) {
  const titleInput = document.getElementById(`edit-title-${cardId}`);
  const descTextarea = document.getElementById(`edit-desc-${cardId}`);
  const errorEl = document.getElementById(`edit-title-error-${cardId}`);

  if (!titleInput) return;

  const title = titleInput.value.trim();

  if (!title) {
    errorEl.classList.add('visible');
    titleInput.focus();
    return;
  }

  errorEl.classList.remove('visible');

  const updatedColumns = state.columns.map((col) => {
    if (col.id !== columnId) return col;
    return {
      ...col,
      cards: col.cards.map((c) => {
        if (c.id !== cardId) return c;
        return {
          ...c,
          title,
          description: descTextarea ? descTextarea.value.trim() : c.description,
        };
      }),
    };
  });

  setState({ columns: updatedColumns });
  renderBoard();
}
