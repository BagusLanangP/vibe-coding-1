# Feature: User Registration API

## Objective
Implement a user registration API endpoint (`POST /api/users`) along with the necessary database schema updates and a clean folder structure.

## Tahapan Implementasi (Step-by-Step Guide)

Ikuti langkah-langkah di bawah ini secara berurutan untuk menyelesaikan fitur ini:

### Langkah 1: Update Database Schema
Buka file `src/db/schema.ts` dan perbarui definisi tabel `users`.

**Spesifikasi Tabel `users`:**
- `id`: integer, auto-increment, primary key
- `name`: varchar (panjang misal 255), not null
- `email`: varchar (panjang misal 255), not null, unique
- `password`: varchar (panjang misal 255), not null
- `role`: varchar (panjang misal 50), not null
- `created_at`: timestamp, default waktu saat ini (now)
- `updated_at`: timestamp, default waktu saat ini (now), auto update saat data berubah

Setelah kode diperbarui, jalankan perintah migrasi:
1. `bun run db:generate`
2. `bun run db:push`

### Langkah 2: Buat Struktur Folder
Di dalam folder `src`, buat dua buah folder baru untuk merapikan struktur kode:
- `src/routes/` : Folder ini hanya untuk menangani *routing* (endpoint API) dan validasi request.
- `src/services/` : Folder ini hanya untuk berisi *business logic* (interaksi ke database, hashing password, dsb).

### Langkah 3: Buat Business Logic (`src/services/users.service.ts`)
Buat file `src/services/users.service.ts`.
Tugas file ini adalah membuat fungsi `registerUser(data)` yang melakukan hal berikut:
1. Menerima data: `name`, `email`, `password`, dan `role`.
2. **Keamanan (PENTING)**: Lakukan *hashing* pada `password` sebelum disimpan. Jangan simpan password dalam bentuk *plain text*. Kamu bisa menggunakan modul bawaan `Bun.password` atau library seperti `bcryptjs`.
3. Gunakan Drizzle ORM (`db.insert`) untuk menyimpan data ke tabel `users`.
4. Ambil dan kembalikan data user yang baru saja dibuat (pastikan membuang/menghilangkan field `password` di data yang dikembalikan).

### Langkah 4: Buat Routing API (`src/routes/users.route.ts`)
Buat file `src/routes/users.route.ts`.
Tugas file ini adalah mendefinisikan *endpoint* Elysia.
- **Endpoint**: `POST /api/users`
- **Request Body**: Wajib divalidasi (menggunakan tipe data `t` dari Elysia). Body harus memiliki `name`, `email`, `password`, dan `role`.
- **Logic**: Panggil fungsi `registerUser` dari `users.service.ts`.
- **Response Format**: Format JSON yang dikembalikan harus *persis* seperti ini:

```json
{
  "message": "User created successfully",
  "data": {
    "id": 1,
    "name": "bagus",
    "email": "user@example.com",
    "role": "user",
    "created_at": "2022-01-01T00:00:00.000Z",
    "updated_at": "2022-01-01T00:00:00.000Z"
  }
}
```

### Langkah 5: Registrasi Route di Main App (`src/index.ts`)
Buka `src/index.ts`.
1. Hapus endpoint `/users` (contoh) yang sebelumnya ada di file ini.
2. Import route dari `src/routes/users.route.ts`.
3. Daftarkan route tersebut ke instance Elysia utama menggunakan metode `.use()`.

### Langkah 6: Testing (Verifikasi)
1. Jalankan aplikasi: `bun run dev`
2. Tes endpoint `POST http://localhost:3000/api/users` (bisa menggunakan curl, Postman, atau alat lainnya) dengan JSON body yang sesuai.
3. Pastikan respons yang didapat sesuai dengan format yang diminta dan password di database benar-benar sudah di-*hash*.
