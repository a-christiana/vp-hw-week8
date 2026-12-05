const router = require('express').Router();
const pool = require('../db');

// 1. Create mata kuliah
router.post('/', async (req, res, next) => {
  try {
    const { nama, kode, namaDosen, imageUrl } = req.body;
    if (!nama || !kode || !namaDosen)
      return res.status(400).json({ message: 'nama, kode, namaDosen wajib diisi' });
    const { rows } = await pool.query(
      `INSERT INTO matakuliah (nama, kode, nama_dosen, image_url) VALUES ($1,$2,$3,$4)
       RETURNING id, nama, kode, nama_dosen AS "namaDosen", image_url AS "imageUrl"`,
      [nama, kode, namaDosen, imageUrl || null]);
    res.status(201).json({ message: 'Mata kuliah berhasil dibuat', data: rows[0] });
  } catch (e) { next(e); }
});

// 2. Semua mata kuliah + mahasiswa (tiap mahasiswa hanya 1x per mata kuliah)
router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(`
      SELECT m.id, m.nama, m.kode, m.nama_dosen AS "namaDosen", m.image_url AS "imageUrl",
        COALESCE((
          SELECT json_agg(json_build_object('id', s.id, 'nama', s.nama, 'nim', s.nim) ORDER BY s.id)
          FROM mahasiswa s
          WHERE s.id IN (SELECT DISTINCT k.mahasiswa_id FROM kelas k WHERE k.matakuliah_id = m.id)
        ), '[]') AS mahasiswa
      FROM matakuliah m
      ORDER BY m.id`);
    res.json({ data: rows });
  } catch (e) { next(e); }
});

// 3. Jadwal kelas berdasarkan ID mata kuliah
router.get('/:id/jadwal', async (req, res, next) => {
  try {
    const mk = await pool.query('SELECT id, nama, kode FROM matakuliah WHERE id = $1', [req.params.id]);
    if (!mk.rows.length) return res.status(404).json({ message: 'Mata kuliah tidak ditemukan' });

    const { rows } = await pool.query(`
      SELECT k.id,
             to_char(k.tanggal_kelas,'YYYY-MM-DD') AS "tanggalKelas",
             to_char(k.jam_kelas,'HH24:MI')        AS "jamKelas",
             s.id AS "mahasiswaId", s.nama AS "namaMahasiswa", s.nim
      FROM kelas k
      JOIN mahasiswa s ON s.id = k.mahasiswa_id
      WHERE k.matakuliah_id = $1
      ORDER BY k.tanggal_kelas, k.jam_kelas, s.id`, [req.params.id]);
    res.json({ matakuliah: mk.rows[0], jadwal: rows });
  } catch (e) { next(e); }
});

// 4. Update mata kuliah by ID
router.put('/:id', async (req, res, next) => {
  try {
    const { nama, kode, namaDosen, imageUrl } = req.body;
    const { rows } = await pool.query(
      `UPDATE matakuliah SET
         nama = COALESCE($1, nama), kode = COALESCE($2, kode),
         nama_dosen = COALESCE($3, nama_dosen), image_url = COALESCE($4, image_url)
       WHERE id = $5
       RETURNING id, nama, kode, nama_dosen AS "namaDosen", image_url AS "imageUrl"`,
      [nama, kode, namaDosen, imageUrl, req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Mata kuliah tidak ditemukan' });
    res.json({ message: 'Mata kuliah berhasil diupdate', data: rows[0] });
  } catch (e) { next(e); }
});

// 5. Hapus mata kuliah by ID
router.delete('/:id', async (req, res, next) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM matakuliah WHERE id = $1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ message: 'Mata kuliah tidak ditemukan' });
    res.json({ message: 'Mata kuliah berhasil dihapus' });
  } catch (e) { next(e); }
});

module.exports = router;
