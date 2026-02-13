import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import NotesList from '../components/NotesList';
import SearchBar from '../components/SearchBar';

function HomePage({ notes }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  function onKeywordChangeHandler(keyword) {
    setSearchParams({ keyword });
  }

  const filteredNotes = notes.filter((note) => {
    return note.title.toLowerCase().includes(keyword.toLowerCase());
  });

  return (
    <>
      <h2>Catatan Aktif</h2>
      <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
      {filteredNotes.length > 0 ? (
        <NotesList notes={filteredNotes} />
      ) : (
        <div className="notes-list-empty">
          <p>Tidak ada catatan</p>
        </div>
      )}
      <div className="homepage__action">
        <Link to="/notes/new" className="add-btn" title="Tambah">
          <span className="add-btn__text">Add Notes</span>
          <span className="add-btn__icon">
            <svg className="add-btn__svg" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
              <line x1="12" x2="12" y1="5" y2="19"></line>
              <line x1="5" x2="19" y1="12" y2="12"></line>
            </svg>
          </span>
        </Link>
      </div>
    </>
  );
}

export default HomePage;