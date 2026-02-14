import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import NotesList from '../components/NotesList';
import SearchBar from '../components/SearchBar';
import LoadingIndicator from '../components/LoadingIndicator';
import { getActiveNotes } from '../utils/network-data';
import { LanguageContext } from '../context/LanguageContext';

function HomePage() {
  const { t } = useContext(LanguageContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNotes() {
      setLoading(true);
      const { error, data } = await getActiveNotes();
      if (!error) {
        setNotes(data);
      }
      setLoading(false);
    }
    fetchNotes();
  }, []);

  function onKeywordChangeHandler(kw) {
    setSearchParams({ keyword: kw });
  }

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(keyword.toLowerCase()),
  );

  if (loading) {
    return <LoadingIndicator />;
  }

  return (
    <>
      <h2>{t.activeNotes}</h2>
      <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
      {filteredNotes.length > 0 ? (
        <NotesList notes={filteredNotes} />
      ) : (
        <div className="notes-list-empty">
          <p>{t.emptyNotes}</p>
        </div>
      )}
      <div className="homepage__action">
        <Link to="/notes/new" className="add-btn" title={t.addNote}>
          <span className="add-btn__text">{t.addNote}</span>
          <span className="add-btn__icon">
            <svg
              className="add-btn__svg"
              fill="none"
              height="24"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="24"
              xmlns="http://www.w3.org/2000/svg"
            >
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