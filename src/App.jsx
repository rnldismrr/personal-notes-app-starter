import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import AddPage from './pages/AddPage';
import ArchivePage from './pages/ArchivePage';
import NotFoundPage from './pages/NotFoundPage';
import { getActiveNotes, getArchivedNotes, addNote, deleteNote, archiveNote, unarchiveNote } from './utils/local-data';

function App() {
  const [notes, setNotes] = React.useState(getActiveNotes());
  const [archivedNotes, setArchivedNotes] = React.useState(getArchivedNotes());

  const onAddNoteHandler = ({ title, body }) => {
    addNote({ title, body });
    setNotes(getActiveNotes());
  };

  const onDeleteHandler = (id) => {
    deleteNote(id);
    setNotes(getActiveNotes());
    setArchivedNotes(getArchivedNotes());
  };

  const onArchiveHandler = (id) => {
    archiveNote(id);
    setNotes(getActiveNotes());
    setArchivedNotes(getArchivedNotes());
  };

  const onUnarchiveHandler = (id) => {
    unarchiveNote(id);
    setNotes(getActiveNotes());
    setArchivedNotes(getArchivedNotes());
  };

  return (
    <div className="app-container">
      <Navigation />
      <main>
        <Routes>
          <Route path="/" element={<HomePage notes={notes} />} />
          <Route path="/archives" element={<ArchivePage notes={archivedNotes} />} />
          <Route path="/notes/new" element={<AddPage addNote={onAddNoteHandler} />} />
          <Route 
            path="/notes/:id" 
            element={
              <DetailPage 
                onDelete={onDeleteHandler}
                onArchive={onArchiveHandler}
                onUnarchive={onUnarchiveHandler}
              />
            } 
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;