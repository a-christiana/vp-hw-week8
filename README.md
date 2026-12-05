# API Akademik (Express.js + PostgreSQL)

## Langkah menjalankan
1. Install Node.js (LTS) dan PostgreSQL + pgAdmin.
2. Di pgAdmin: klik kanan *Databases* > Create > Database... > nama: `akademik`.
3. Buka Query Tool pada database `akademik`, buka/paste isi `db/schema.sql`, Execute (F5).
4. Salin `.env.example` menjadi `.env`, isi `DB_PASSWORD` sesuai password postgres.
5. Di terminal VS Code:
   ```
   npm install
   npm start
   ```
6. Di Postman: Import `Akademik.postman_collection.json`, lalu jalankan request.

## Endpoint
| Method | URL | Keterangan |
|---|---|---|
| POST | /mahasiswa | Create mahasiswa `{nama, nim}` |
| GET | /mahasiswa | Semua mahasiswa |
| PUT | /mahasiswa/:id | Update mahasiswa |
| DELETE | /mahasiswa/:id | Hapus mahasiswa |
| POST | /mahasiswa/:id/matakuliah | Daftarkan ke MK `{matakuliahId, tanggalKelas, jamKelas}` |
| POST | /matakuliah | Create MK `{nama, kode, namaDosen, imageUrl}` |
| GET | /matakuliah | Semua MK + mahasiswa (unik) |
| GET | /matakuliah/:id/jadwal | Jadwal kelas MK |
| PUT | /matakuliah/:id | Update MK |
| DELETE | /matakuliah/:id | Hapus MK |
