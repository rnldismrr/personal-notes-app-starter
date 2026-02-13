import { getInitialData } from './local-data';

let notes = getInitialData();

function getActiveNotes() {
  return notes.filter((note) => !note.archived);
}

function getArchivedNotes() {
  return notes.filter((note) => note.archived);
}

function getNote(id) {
  return notes.find((note) => note.id === id) || null;
}

function addNote({ title, body }) {
  notes = [
    ...notes,
    {
      id: `notes-${+new Date()}`,
      title: title || '(tanpa judul)',
      body,
      archived: false,
      createdAt: new Date().toISOString(),
    },
  ];
}

function deleteNote(id) {
  notes = notes.filter((note) => note.id !== id);
}

function archiveNote(id) {
  notes = notes.map((note) => {
    if (note.id === id) {
      return { ...note, archived: true };
    }
    return note;
  });
}

function unarchiveNote(id) {
  notes = notes.map((note) => {
    if (note.id === id) {
      return { ...note, archived: false };
    }
    return note;
  });
}

function showFormattedDate(date) {
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return new Date(date).toLocaleDateString('id-ID', options);
}

export {
  getActiveNotes,
  getArchivedNotes,
  getNote,
  addNote,
  deleteNote,
  archiveNote,
  unarchiveNote,
  showFormattedDate,
};