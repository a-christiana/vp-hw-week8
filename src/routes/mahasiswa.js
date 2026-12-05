const router = require('express').Router();
const pool = require('../db');

// 1. Create mahasiswa
router.post('/', async (req, res, next) => {
  try {
    const { nama, nim } = req.body;
    if (!nama || !nim) return res.status(400).json({ message: 'nama dan nim wajib diisi' });
    const { rows } = await pool.query(
      'INSERT INTO mahasiswa (nama, nim) VALUES ($1, $2) RETURNING *', [nama, nim]);
    res.status(201).json({ message: 'Mahasiswa berhasil dibuat', data: rows[0] });
  } catch (e) { next(e); }
});

// 2. Tampilkan semua mahasiswa
router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM mahasiswa ORDER BY id');
    res.json({ data: rows });
  } catch (e) { next(e); }
});

// 3. Update mahasiswa by ID
router.put('/:id', async (req, res, next) => {
  try {
    const { nama, nim } = req.body;
    const { rows } = await pool.query(
      `UPDATE mahasiswa SET nama = COALESCE($1, nama), nim = COALESCE($2, nim)
       WHERE id = $3 RETURNING *`, [nama, nim, req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Mahasiswa tidak ditemukan' });
    res.json({ message: 'Mahasiswa berhasil diupdate', data: rows[0] });
  } catch (e) { next(e); }
});

// 4. Hapus mahasiswa by ID
router.delete('/:id', async (req, res, next) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM mahasiswa WHERE id = $1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ message: 'Mahasiswa tidak ditemukan' });
    res.json({ message: 'Mahasiswa berhasil dihapus' });
  } catch (e) { next(e); }
});

// 5. Tambah mahasiswa ke mata kuliah + tanggal & jam kelas
router.post('/:id/matakuliah', async (req, res, next) => {
  try {
    const { matakuliahId, tanggalKelas, jamKelas } = req.body;
    if (!matakuliahId || !tanggalKelas || !jamKelas)
      return res.status(400).json({ message: 'matakuliahId, tanggalKelas (YYYY-MM-DD), jamKelas (HH:mm) wajib diisi' });

    const { rows } = await pool.query(
      `INSERT INTO kelas (matakuliah_id, mahasiswa_id, tanggal_kelas, jam_kelas)
       VALUES ($1, $2, $3, $4)
       RETURNING id, matakuliah_id AS "matakuliahId", mahasiswa_id AS "mahasiswaId",
                 to_char(tanggal_kelas,'YYYY-MM-DD') AS "tanggalKelas",
                 to_char(jam_kelas,'HH24:MI') AS "jamKelas"`,
      [matakuliahId, req.params.id, tanggalKelas, jamKelas]);
    res.status(201).json({ message: 'Mahasiswa berhasil ditambahkan ke mata kuliah', data: rows[0] });
  } catch (e) { next(e); }
});

module.exports = router;
