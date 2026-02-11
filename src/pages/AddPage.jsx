import React from 'react';
import { useNavigate } from 'react-router-dom';
import NoteInput from '../components/NoteInput';

function AddPage({ addNote }) {
  const navigate = useNavigate();

  function onAddNoteHandler(note) {
    addNote(note);
    navigate('/');
  }

  return (
    <>
      <h2>Buat Catatan</h2>
      <NoteInput addNote={onAddNoteHandler} />
    </>
  );
}

export default AddPage;