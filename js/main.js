import { setState } from './state.js';
import { renderBoard } from './render.js';
import { loadBoard } from './storage.js';
import { initDragDrop } from './dragdrop.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Load persisted state
  const saved = loadBoard();
  if (saved) {
    setState(saved);
  }

  // 2. Render initial board
  renderBoard();

  // 3. Initialise drag and drop
  initDragDrop();
});
