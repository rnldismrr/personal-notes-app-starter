import React, { createContext, useState } from 'react';

const LanguageContext = createContext();

const translations = {
  id: {
    activeNotes: 'Catatan Aktif',
    archivedNotes: 'Catatan Arsip',
    searchPlaceholder: 'Cari catatan berdasarkan judul...',
    emptyNotes: 'Tidak ada catatan',
    emptyArchive: 'Arsip kosong',
    addNote: 'Add Notes',
    titlePlaceholder: 'Judul catatan...',
    bodyPlaceholder: 'Tulis isi catatanmu di sini...',
    save: 'Simpan',
    archive: 'Archive',
    unarchive: 'AKTIF',
    delete: 'Hapus',
    logout: 'Keluar',
    login: 'Login',
    register: 'Daftar',
    loginTitle: 'Yuk, login untuk menggunakan aplikasi.',
    registerTitle: 'Isi form untuk mendaftar akun.',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    name: 'Name',
    noAccount: 'Belum punya akun?',
    registerHere: 'Daftar di sini',
    hasAccount: 'Sudah punya akun?',
    loginHere: 'Login di sini',
    archived: 'Terarsip',
    notFound: 'Halaman yang Anda cari tidak ditemukan.',
    backHome: 'Kembali ke Beranda',
    noteNotFound: 'Catatan tidak ditemukan.',
    loading: 'Memuat...',
  },
  en: {
    activeNotes: 'Active Notes',
    archivedNotes: 'Archived Notes',
    searchPlaceholder: 'Search notes by title...',
    emptyNotes: 'No notes found',
    emptyArchive: 'Archive is empty',
    addNote: 'Add Notes',
    titlePlaceholder: 'Note title...',
    bodyPlaceholder: 'Write your note here...',
    save: 'Save',
    archive: 'Archive',
    unarchive: 'ACTIVE',
    delete: 'Delete',
    logout: 'Logout',
    login: 'Login',
    register: 'Register',
    loginTitle: 'Login to use the app.',
    registerTitle: 'Fill the form to register.',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    name: 'Name',
    noAccount: "Don't have an account?",
    registerHere: 'Register here',
    hasAccount: 'Already have an account?',
    loginHere: 'Login here',
    archived: 'Archived',
    notFound: 'Page not found.',
    backHome: 'Back to Home',
    noteNotFound: 'Note not found.',
    loading: 'Loading...',
  },
};

function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'id';
  });

  function toggleLanguage() {
    const newLang = language === 'id' ? 'en' : 'id';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
  }

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export { LanguageContext, LanguageProvider };