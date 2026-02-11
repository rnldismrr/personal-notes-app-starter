 import React from 'react';
 import { useSearchParams } from 'react-router-dom';
 import NotesList from '../components/NotesList';
 import SearchBar from '../components/SearchBar';
 
 function ArchivePage({ notes }) {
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
-      <h2>Catatan Arsip</h2>
+      <div className="section-heading">
+        <h2>Catatan Arsip</h2>
+        <p>Semua catatan lama tersimpan rapi dan tetap mudah dicari.</p>
+      </div>
       <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
       {filteredNotes.length > 0 ? (
         <NotesList notes={filteredNotes} />
       ) : (
         <div className="notes-list-empty">
           <p>Tidak ada catatan arsip</p>
         </div>
       )}
     </>
   );
 }
 
