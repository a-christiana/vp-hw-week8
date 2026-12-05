-- Jalankan di pgAdmin: klik kanan database "akademik" > Query Tool > paste > Execute (F5)

DROP TABLE IF EXISTS kelas;
DROP TABLE IF EXISTS mahasiswa;
DROP TABLE IF EXISTS matakuliah;

CREATE TABLE matakuliah (
  id          SERIAL PRIMARY KEY,
  nama        VARCHAR(100) NOT NULL,
  kode        VARCHAR(20)  NOT NULL UNIQUE,
  nama_dosen  VARCHAR(100) NOT NULL,
  image_url   TEXT
);

CREATE TABLE mahasiswa (
  id    SERIAL PRIMARY KEY,
  nama  VARCHAR(100) NOT NULL,
  nim   VARCHAR(20)  NOT NULL UNIQUE
);

-- Pivot table many to many
CREATE TABLE kelas (
  id             SERIAL PRIMARY KEY,
  matakuliah_id  INT  NOT NULL REFERENCES matakuliah(id) ON DELETE CASCADE,
  mahasiswa_id   INT  NOT NULL REFERENCES mahasiswa(id)  ON DELETE CASCADE,
  tanggal_kelas  DATE NOT NULL,
  jam_kelas      TIME NOT NULL,
  UNIQUE (matakuliah_id, mahasiswa_id, tanggal_kelas, jam_kelas)
);

-- ===== DUMMY DATA =====
INSERT INTO matakuliah (nama, kode, nama_dosen, image_url) VALUES
 ('Pemrograman Web',  'IF301', 'Dr. Budi Santoso', 'https://example.com/img/web.jpg'),
 ('Basis Data',       'IF302', 'Dr. Siti Aminah',  'https://example.com/img/db.jpg');

INSERT INTO mahasiswa (nama, nim) VALUES
 ('Andi Pratama',  '2024001'),  -- 1 : Pemrograman Web
 ('Budi Hartono',  '2024002'),  -- 2 : Pemrograman Web
 ('Citra Dewi',    '2024003'),  -- 3 : Basis Data
 ('Dina Lestari',  '2024004'),  -- 4 : Basis Data
 ('Eko Wijaya',    '2024005');  -- 5 : kedua mata kuliah

INSERT INTO kelas (matakuliah_id, mahasiswa_id, tanggal_kelas, jam_kelas) VALUES
 (1, 1, '2026-12-08', '08:00'),
 (1, 2, '2026-12-08', '08:00'),
 (1, 5, '2026-12-08', '08:00'),
 (1, 5, '2026-12-15', '08:00'),  -- Eko 2x di MK yang sama (tetap tampil sekali di GET matakuliah)
 (2, 3, '2026-12-09', '10:00'),
 (2, 4, '2026-12-09', '10:00'),
 (2, 5, '2026-12-09', '10:00');
