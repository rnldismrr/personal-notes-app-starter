import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNote } from '../utils/local-data';
import { showFormattedDate } from '../utils';
import parser from 'html-react-parser';

function DetailPage({ onDelete, onArchive, onUnarchive }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const note = getNote(id);

  if (!note) {
    return (
      <div className="detail-page">
        <h2>Catatan tidak ditemukan</h2>
      </div>
    );
  }

  function onDeleteHandler() {
    onDelete(id);
    navigate('/');
  }

  function onArchiveHandler() {
    onArchive(id);
    navigate('/');
  }

  function onUnarchiveHandler() {
    onUnarchive(id);
    navigate('/');
  }

  return (
    <>
      <div className="detail-page">
        <h3 className="detail-page__title">{note.title}</h3>
        <p className="detail-page__createdAt">{showFormattedDate(note.createdAt)}</p>
        <div className="detail-page__body">
          {parser(note.body)}
        </div>
      </div>
      <div className="detail-page__action">
        {note.archived ? (
          <button className="action" type="button" title="Aktifkan" onClick={onUnarchiveHandler}>
            📂
          </button>
        ) : (
          <button className="action" type="button" title="Arsipkan" onClick={onArchiveHandler}>
            📥
          </button>
        )}
        <button className="action" type="button" title="Hapus" onClick={onDeleteHandler}>
          🗑️
        </button>
      </div>
    </>
  );
}

export default DetailPage;