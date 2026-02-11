import React from 'react';
import { useNavigate } from 'react-router-dom';
import parser from 'html-react-parser';
import { showFormattedDate } from '../utils';
 
function DetailPage({ note, onDelete, onArchive, onUnarchive }) {
  const navigate = useNavigate();
  const { id } = note;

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
        <p className="detail-page__createdAt">
          {showFormattedDate(note.createdAt)}
        </p>
        <div className="detail-page__body rich-text-body">
          {parser(note.body)}
        </div>
      </div>

      <div className="detail-page__action">
        {note.archived ? (
          <button
            className="action"
            type="button"
            title="Aktifkan"
            onClick={onUnarchiveHandler}
          >
            📂
          </button>
        ) : (
          <button
            className="action"
            type="button"
            title="Arsipkan"
            onClick={onArchiveHandler}
          >
            📥
          </button>
        )}

        <button
          className="action"
          type="button"
          title="Hapus"
          onClick={onDeleteHandler}
        >
          🗑️
        </button>
      </div>
    </>
  );
}

export default DetailPage;