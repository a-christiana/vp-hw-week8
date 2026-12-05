require('dotenv').config();
const express = require('express');

const app = express();
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'API Akademik berjalan' }));
app.use('/mahasiswa', require('./routes/mahasiswa'));
app.use('/matakuliah', require('./routes/matakuliah'));

// 404
app.use((req, res) => res.status(404).json({ message: 'Endpoint tidak ditemukan' }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  if (err.code === '23505') return res.status(409).json({ message: 'Data duplikat (kode/NIM/jadwal sudah ada)' });
  if (err.code === '23503') return res.status(404).json({ message: 'ID mahasiswa / mata kuliah tidak ditemukan' });
  if (err.code === '22P02' || err.code === '22007' || err.code === '22008')
    return res.status(400).json({ message: 'Format data tidak valid' });
  res.status(500).json({ message: 'Terjadi kesalahan server' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server jalan di http://localhost:${PORT}`));
