import React from 'react';
import { Link } from 'react-router-dom';
import { showFormattedDate } from '../utils';
import NoteItemBody from './NoteItemBody';

function NoteItem({ id, title, body, createdAt }) {
  return (
    <Link to={`/notes/${id}`} className="note-item">
      <h3 className="note-item__title">{title}</h3>
      <p className="note-item__createdAt">{showFormattedDate(createdAt)}</p>
      <NoteItemBody body={body} />
    </Link>
  );
}

export default NoteItem;