import { state } from './state.js';

export function renderBoard() {
  for (const column of state.columns) {
    const listEl = document.getElementById(`list-${column.id}`);
    const countEl = document.getElementById(`count-${column.id}`);
    const footerEl = document.getElementById(`footer-${column.id}`);

    if (!listEl || !countEl || !footerEl) continue;

    // Update card count badge
    countEl.textContent = String(column.cards.length);

    // Clear and re-render card list
    listEl.innerHTML = '';
    for (const card of column.cards) {
      listEl.appendChild(createCardElement(card, column.id));
    }

    // Render footer (add button)
    footerEl.innerHTML = '';
    footerEl.appendChild(createAddButton(column.id));
  }
}

function createCardElement(card, columnId) {
  const article = document.createElement('article');
  article.className = 'card';
  article.setAttribute('role', 'listitem');
  article.setAttribute('draggable', 'true');
  article.dataset.cardId = card.id;
  article.dataset.columnId = columnId;

  // Card actions (edit + delete)
  const actions = document.createElement('div');
  actions.className = 'card-actions';

  const editBtn = document.createElement('button');
  editBtn.className = 'btn-icon btn-edit';
  editBtn.dataset.action = 'edit';
  editBtn.dataset.cardId = card.id;
  editBtn.dataset.columnId = columnId;
  editBtn.setAttribute('aria-label', 'Edit card');
  editBtn.setAttribute('title', 'Edit');
  // Pencil icon — safe SVG via textContent-equivalent innerHTML (not user content)
  editBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`;

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'btn-icon btn-delete';
  deleteBtn.dataset.action = 'delete';
  deleteBtn.dataset.cardId = card.id;
  deleteBtn.dataset.columnId = columnId;
  deleteBtn.setAttribute('aria-label', 'Delete card');
  deleteBtn.setAttribute('title', 'Delete');
  deleteBtn.textContent = '×';

  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  // Card title
  const titleEl = document.createElement('p');
  titleEl.className = 'card-title';
  titleEl.textContent = card.title;

  article.appendChild(actions);
  article.appendChild(titleEl);

  // Card description (optional)
  if (card.description && card.description.trim() !== '') {
    const descEl = document.createElement('p');
    descEl.className = 'card-description';
    descEl.textContent = card.description;
    article.appendChild(descEl);
  }

  return article;
}

function createAddButton(columnId) {
  const btn = document.createElement('button');
  btn.className = 'btn-add-card';
  btn.dataset.action = 'add-card';
  btn.dataset.columnId = columnId;
  btn.setAttribute('aria-label', `Add card to ${columnId} column`);

  const icon = document.createElement('span');
  icon.className = 'btn-add-card-icon';
  icon.textContent = '+';
  icon.setAttribute('aria-hidden', 'true');

  const label = document.createElement('span');
  label.textContent = 'Add a card';

  btn.appendChild(icon);
  btn.appendChild(label);
  return btn;
}

export function renderAddForm(columnId) {
  const footerEl = document.getElementById(`footer-${columnId}`);
  if (!footerEl) return;

  footerEl.innerHTML = '';

  const form = document.createElement('div');
  form.className = 'card-form';
  form.dataset.form = 'add';
  form.dataset.columnId = columnId;

  // Title field
  const titleField = document.createElement('div');
  titleField.className = 'form-field';

  const titleLabel = document.createElement('label');
  titleLabel.setAttribute('for', `add-title-${columnId}`);
  titleLabel.textContent = 'Title';

  const titleInput = document.createElement('input');
  titleInput.type = 'text';
  titleInput.id = `add-title-${columnId}`;
  titleInput.className = 'form-input';
  titleInput.placeholder = 'Card title…';
  titleInput.setAttribute('autocomplete', 'off');

  const titleError = document.createElement('span');
  titleError.className = 'form-error';
  titleError.id = `add-title-error-${columnId}`;
  titleError.textContent = 'Title is required';
  titleError.setAttribute('role', 'alert');

  titleField.appendChild(titleLabel);
  titleField.appendChild(titleInput);
  titleField.appendChild(titleError);

  // Description field
  const descField = document.createElement('div');
  descField.className = 'form-field';

  const descLabel = document.createElement('label');
  descLabel.setAttribute('for', `add-desc-${columnId}`);
  descLabel.textContent = 'Description (optional)';

  const descTextarea = document.createElement('textarea');
  descTextarea.id = `add-desc-${columnId}`;
  descTextarea.className = 'form-textarea';
  descTextarea.placeholder = 'Add a description…';

  descField.appendChild(descLabel);
  descField.appendChild(descTextarea);

  // Actions
  const formActions = document.createElement('div');
  formActions.className = 'form-actions';

  const saveBtn = document.createElement('button');
  saveBtn.type = 'button';
  saveBtn.className = 'btn-primary';
  saveBtn.dataset.action = 'save-add';
  saveBtn.dataset.columnId = columnId;
  saveBtn.textContent = 'Add card';

  const cancelBtn = document.createElement('button');
  cancelBtn.type = 'button';
  cancelBtn.className = 'btn-secondary';
  cancelBtn.dataset.action = 'cancel-add';
  cancelBtn.dataset.columnId = columnId;
  cancelBtn.textContent = 'Cancel';

  formActions.appendChild(saveBtn);
  formActions.appendChild(cancelBtn);

  form.appendChild(titleField);
  form.appendChild(descField);
  form.appendChild(formActions);

  footerEl.appendChild(form);

  titleInput.focus();
}

export function renderEditForm(card, columnId) {
  const cardEl = document.querySelector(`[data-card-id="${card.id}"]`);
  if (!cardEl) return;

  const form = document.createElement('div');
  form.className = 'card-form';
  form.dataset.form = 'edit';
  form.dataset.cardId = card.id;
  form.dataset.columnId = columnId;

  // Title field
  const titleField = document.createElement('div');
  titleField.className = 'form-field';

  const titleLabel = document.createElement('label');
  titleLabel.setAttribute('for', `edit-title-${card.id}`);
  titleLabel.textContent = 'Title';

  const titleInput = document.createElement('input');
  titleInput.type = 'text';
  titleInput.id = `edit-title-${card.id}`;
  titleInput.className = 'form-input';
  titleInput.value = card.title;
  titleInput.setAttribute('autocomplete', 'off');

  const titleError = document.createElement('span');
  titleError.className = 'form-error';
  titleError.id = `edit-title-error-${card.id}`;
  titleError.textContent = 'Title is required';
  titleError.setAttribute('role', 'alert');

  titleField.appendChild(titleLabel);
  titleField.appendChild(titleInput);
  titleField.appendChild(titleError);

  // Description field
  const descField = document.createElement('div');
  descField.className = 'form-field';

  const descLabel = document.createElement('label');
  descLabel.setAttribute('for', `edit-desc-${card.id}`);
  descLabel.textContent = 'Description (optional)';

  const descTextarea = document.createElement('textarea');
  descTextarea.id = `edit-desc-${card.id}`;
  descTextarea.className = 'form-textarea';
  descTextarea.value = card.description || '';

  descField.appendChild(descLabel);
  descField.appendChild(descTextarea);

  // Actions
  const formActions = document.createElement('div');
  formActions.className = 'form-actions';

  const saveBtn = document.createElement('button');
  saveBtn.type = 'button';
  saveBtn.className = 'btn-primary';
  saveBtn.dataset.action = 'save-edit';
  saveBtn.dataset.cardId = card.id;
  saveBtn.dataset.columnId = columnId;
  saveBtn.textContent = 'Save';

  const cancelBtn = document.createElement('button');
  cancelBtn.type = 'button';
  cancelBtn.className = 'btn-secondary';
  cancelBtn.dataset.action = 'cancel-edit';
  cancelBtn.dataset.columnId = columnId;
  cancelBtn.textContent = 'Cancel';

  formActions.appendChild(saveBtn);
  formActions.appendChild(cancelBtn);

  form.appendChild(titleField);
  form.appendChild(descField);
  form.appendChild(formActions);

  cardEl.replaceWith(form);

  titleInput.focus();
  // Place cursor at end of input
  titleInput.setSelectionRange(titleInput.value.length, titleInput.value.length);
}
