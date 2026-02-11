 import React from 'react';
 import { useSearchParams } from 'react-router-dom';
 import { Link } from 'react-router-dom';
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
-      <h2>Catatan Aktif</h2>
+      <div className="section-heading">
+        <h2>Catatan Aktif</h2>
+        <p>Kelola ide, rencana, dan insight dengan tampilan yang elegan.</p>
+      </div>
       <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
       {filteredNotes.length > 0 ? (
         <NotesList notes={filteredNotes} />
       ) : (
         <div className="notes-list-empty">
           <p>Tidak ada catatan</p>
         </div>
       )}
       <div className="homepage__action">
         <Link to="/notes/new" className="action" title="Tambah">
           +
         </Link>
       </div>
     </>
   );
 }