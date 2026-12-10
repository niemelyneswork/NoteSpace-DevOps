const form = document.querySelector('#note-form');
const titleInput = document.querySelector('#title');
const contentInput = document.querySelector('#content');
const notesList = document.querySelector('#notes-list');
const emptyState = document.querySelector('#empty-state');
const message = document.querySelector('#message');
const count = document.querySelector('#note-count');
const formHeading = document.querySelector('#form-heading');
const saveButton = document.querySelector('#save-button');
const cancelButton = document.querySelector('#cancel-button');

let editingId = null;
let notes = [];

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  if (!response.ok) {
    const error = response.status === 204 ? null : await response.json();
    throw new Error(error?.error || `Request failed (${response.status})`);
  }
  return response.status === 204 ? null : response.json();
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.style.color = isError ? '#b42318' : '#27734b';
}

function resetForm() {
  editingId = null;
  form.reset();
  formHeading.textContent = 'Create a note';
  saveButton.textContent = 'Save note';
  cancelButton.classList.add('hidden');
}

function renderNotes() {
  notesList.replaceChildren();
  emptyState.classList.toggle('hidden', notes.length > 0);
  count.textContent = `${notes.length} ${notes.length === 1 ? 'note' : 'notes'}`;

  for (const note of notes) {
    const card = document.createElement('article');
    card.className = 'note-card';

    const heading = document.createElement('h3');
    heading.textContent = note.title;
    const body = document.createElement('p');
    body.textContent = note.content;
    const date = document.createElement('div');
    date.className = 'note-date';
    date.textContent = `Updated ${new Date(note.updatedAt).toLocaleString()}`;

    const actions = document.createElement('div');
    actions.className = 'note-actions';
    const edit = document.createElement('button');
    edit.textContent = 'Edit';
    edit.type = 'button';
    edit.addEventListener('click', () => startEdit(note));
    const remove = document.createElement('button');
    remove.textContent = 'Delete';
    remove.type = 'button';
    remove.className = 'delete';
    remove.addEventListener('click', () => deleteNote(note.id));

    actions.append(edit, remove);
    card.append(heading, body, date, actions);
    notesList.append(card);
  }
}

async function loadNotes() {
  try {
    notes = await request('/api/notes');
    renderNotes();
  } catch (error) {
    showMessage(error.message, true);
  }
}

function startEdit(note) {
  editingId = note.id;
  titleInput.value = note.title;
  contentInput.value = note.content;
  formHeading.textContent = 'Edit note';
  saveButton.textContent = 'Update note';
  cancelButton.classList.remove('hidden');
  titleInput.focus();
}

async function deleteNote(id) {
  if (!window.confirm('Delete this note?')) return;
  try {
    await request(`/api/notes/${id}`, { method: 'DELETE' });
    showMessage('Note deleted.');
    await loadNotes();
  } catch (error) {
    showMessage(error.message, true);
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const payload = { title: titleInput.value, content: contentInput.value };
  try {
    if (editingId) {
      await request(`/api/notes/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) });
      showMessage('Note updated.');
    } else {
      await request('/api/notes', { method: 'POST', body: JSON.stringify(payload) });
      showMessage('Note saved.');
    }
    resetForm();
    await loadNotes();
  } catch (error) {
    showMessage(error.message, true);
  }
});

cancelButton.addEventListener('click', resetForm);
loadNotes();
