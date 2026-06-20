import { saveBoard } from './storage.js';

export const state = {
  columns: [
    { id: 'todo', title: 'To Do', cards: [] },
    { id: 'in-progress', title: 'In Progress', cards: [] },
    { id: 'done', title: 'Done', cards: [] },
  ],
  draggedCardId: null,
  dragSourceColumnId: null,
};

export function setState(updates) {
  Object.assign(state, updates);
  saveBoard(state);
}
