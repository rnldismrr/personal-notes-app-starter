import React from 'react';
import parser from 'html-react-parser';

function NoteItemBody({ body }) {
  return (
    <div className="note-item__body">
      {parser(body)}
    </div>
  );
}

export default NoteItemBody;