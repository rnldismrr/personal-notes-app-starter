const initialData = [
  {
    id: 'notes-1',
    title: 'Babel',
    body: 'Babel merupakan tools open-source yang digunakan untuk mengubah sintaks ECMAScript 2015+ menjadi sintaks yang didukung oleh JavaScript engine versi lama. Babel sering dipakai ketika kita menggunakan sintaks terbaru termasuk sintaks JSX.',
    archived: false,
    createdAt: '2022-04-14T04:27:34.572Z',
  },
  {
    id: 'notes-2',
    title: 'Functional Component',
    body: 'Komponen fungsional adalah fungsi JavaScript biasa yang menerima props sebagai argumen dan mengembalikan React element. Komponen ini lebih sederhana dibandingkan class component.',
    archived: false,
    createdAt: '2022-07-13T04:27:34.572Z',
  },
  {
    id: 'notes-3',
    title: 'Prop Types',
    body: 'PropTypes adalah sebuah fitur di React yang digunakan untuk memvalidasi tipe data yang diterima oleh sebuah komponen melalui props.',
    archived: false,
    createdAt: '2022-07-20T04:27:34.572Z',
  },
  {
    id: 'notes-4',
    title: 'Belajar Redux',
    body: 'Redux adalah pustaka manajemen state yang sering digunakan bersama React. Redux membantu mengelola state aplikasi secara terpusat.',
    archived: true,
    createdAt: '2022-08-11T04:27:34.572Z',
  },
  {
    id: 'notes-5',
    title: 'Catatan Lama',
    body: 'Ini adalah catatan yang sudah diarsipkan. Catatan terarsip dapat dilihat di halaman arsip.',
    archived: true,
    createdAt: '2022-09-01T04:27:34.572Z',
  },
];

function getInitialData() {
  return initialData;
}

export { getInitialData };