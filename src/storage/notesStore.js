const fs = require('fs/promises');
const path = require('path');

const dataFile = process.env.NOTES_FILE || path.join(__dirname, '..', '..', 'data', 'notes.json');

async function ensureFile() {
  await fs.mkdir(path.dirname(dataFile), { recursive: true });
  try {
    await fs.access(dataFile);
  } catch {
    await fs.writeFile(dataFile, '[]', 'utf8');
  }
}

async function readNotes() {
  await ensureFile();
  const raw = await fs.readFile(dataFile, 'utf8');
  return JSON.parse(raw || '[]');
}

async function writeNotes(notes) {
  await ensureFile();
  await fs.writeFile(dataFile, JSON.stringify(notes, null, 2), 'utf8');
}

async function getAll() {
  return readNotes();
}

async function create(note) {
  const notes = await readNotes();
  notes.unshift(note);
  await writeNotes(notes);
  return note;
}

async function update(id, changes) {
  const notes = await readNotes();
  const index = notes.findIndex(note => note.id === id);
  if (index === -1) return null;
  notes[index] = { ...notes[index], ...changes, updatedAt: new Date().toISOString() };
  await writeNotes(notes);
  return notes[index];
}

async function remove(id) {
  const notes = await readNotes();
  const filtered = notes.filter(note => note.id !== id);
  if (filtered.length === notes.length) return false;
  await writeNotes(filtered);
  return true;
}

module.exports = { getAll, create, update, remove };
