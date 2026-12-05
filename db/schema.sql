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
 ('Web Programming',  'IMT2018123', 'Elizabeth', 'https://i.pinimg.com/736x/2d/13/4f/2d134fcd136a0df296078a881d988403.jpg'),
 ('Data Structure',   'IMT2018124', 'Rudi', 'https://i.pinimg.com/736x/74/c8/6c/74c86cc30bdb45aa368d32164a9edcc8.jpg');

INSERT INTO mahasiswa (nama, nim) VALUES
 ('Angelina',  '2025001'),  -- 
 ('Callista',  '2025002'),  -- 
 ('Michelle',    '2025003'),  -- 
 ('Ina',  '2025004'),  -- 
 ('Christa',    '2025005');  -- 

INSERT INTO kelas (matakuliah_id, mahasiswa_id, tanggal_kelas, jam_kelas) VALUES
 (1, 1, '2026-12-08', '08:00'),
 (1, 2, '2026-12-08', '08:00'),
 (1, 5, '2026-12-08', '08:00'),
 (1, 5, '2026-12-15', '08:00'),  -- 
 (2, 3, '2026-12-09', '10:00'),
 (2, 4, '2026-12-09', '10:00'),
 (2, 5, '2026-12-09', '10:00');
