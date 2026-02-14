import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

function SearchBar({ keyword, keywordChange }) {
  const { t } = useContext(LanguageContext);

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder={t.searchPlaceholder}
        value={keyword}
        onChange={(e) => keywordChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;