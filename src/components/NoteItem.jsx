import React from 'react';
import { Link } from 'react-router-dom';
import NoteItemBody from './NoteItemBody';
import { showFormattedDate } from '../utils';

function NoteItem({ id, title, body, createdAt }) {
  return (
    <div className="note-item">
      <h3 className="note-item__title">
        <Link to={`/notes/${id}`}>{title}</Link>
      </h3>
      <p className="note-item__createdAt">{showFormattedDate(createdAt)}</p>
      <NoteItemBody body={body} />
    </div>
  );
}

export default NoteItem;