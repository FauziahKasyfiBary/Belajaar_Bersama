/* =========================================================
   PENGATURAN WEBSITE — cukup ubah file ini saja.
   Bagian yang dikosongkan ([] atau null) otomatis disembunyikan,
   jadi website tetap rapi walau datanya belum lengkap.
   ========================================================= */
const SITE = {
  // Nomor WhatsApp admin: awali 62, tanpa + dan tanpa 0 di depan. Contoh: "6281234567890"
  whatsapp: "6281289377178",
  email: "",          // contoh: "admin@belajarpublish.id" (kosong = disembunyikan)
  instagram: "",      // contoh: "https://instagram.com/belajarpublish"
  alamat: "Jakarta, Indonesia",

  // Harga program. Kosongkan ("") untuk menampilkan "Hubungi kami".
  harga: {
    dasar: "",        // contoh: "Rp 350.000"
    intensif: "",
    submit: "",
    tematik: "",
    privat: "",
  },

  // Angka capaian. null = kotak disembunyikan.
  capaian: [
    { angka: null, label: "Peserta terlatih" },
    { angka: null, label: "Kelas terlaksana" },
    { angka: null, label: "Artikel peserta terbit" },
    { angka: null, label: "Mitra kampus" },
  ],

  // Jadwal kelas. Format tanggal: "YYYY-MM-DDTHH:MM:00+07:00". Jadwal yang sudah lewat otomatis hilang.
  jadwal: [
    { program: "Kelas Dasar Menulis Artikel Ilmiah", tanggal: "2027-01-17T09:00:00+07:00", mode: "Daring (Zoom)", kuota: 30, terisi: 0 },
    { program: "Kelas Menulis Intensif", tanggal: "2027-02-07T09:00:00+07:00", mode: "Daring (Zoom)", kuota: 20, terisi: 0 },
    { program: "Kelas Submit Jurnal", tanggal: "2027-02-21T13:00:00+07:00", mode: "Daring (Zoom)", kuota: 25, terisi: 0 },
  ],

  // Mentor tambahan (Dr. Fauziah sudah tampil di halaman). Contoh:
  // { nama: "Dr. Nama Mentor", peran: "Mentor", keterangan: "Dosen ..., Universitas ...", scholar: "https://scholar.google.com/...", sinta: "" }
  mentor: [
    { nama: "Dr. Nur Hayati, S.Si., MTI", peran: "Mentor", keterangan: "Dosen Informatika, Universitas Nasional, Jakarta. Lulusan S1 Universitas Nasional, S2 Universitas Indonesia, dan S3 IPB University.", scholar: "https://scholar.google.com/citations?user=TIyUUo0AAAAJ&hl=id", sinta: "" },
  ],

  // Artikel peserta yang sudah terbit. Contoh:
  // { judul: "Judul artikel", jurnal: "Nama Jurnal", peringkat: "SINTA 2", doi: "https://doi.org/10.xxxx/xxxx" }
  karya: [],

  // Testimoni asli peserta (dengan izin). Contoh:
  // { teks: "Kelasnya membantu saya ...", nama: "Nama Peserta", instansi: "Universitas ..." }
  testimoni: [],
};
