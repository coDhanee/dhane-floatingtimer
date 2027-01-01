# Dhane Stopwatch

**Dhane Stopwatch** adalah aplikasi stopwatch berbasis web sederhana yang mendukung mode **Document Picture-in-Picture (PiP)** sehingga timer dapat melayang di atas aplikasi lain, serta dilengkapi logika penyimpanan **localStorage** agar waktu tetap akurat dan tidak hilang meskipun halaman di-*refresh*.

## Fitur Utama

* **Tampilan Waktu Presisi**: Menampilkan format waktu `JJ:MM:DD,ms` (Jam, Menit, Detik, dan seperseratus detik).

* **Kontrol Dasar Lengkap**:

  * `Start` untuk memulai timer.

  * `Jeda` untuk menghentikan sementara.

  * `Reset` untuk mengembalikan waktu ke `00:00:00,00` sekaligus menghapus data tersimpan.

* **Mode Picture-in-Picture (PiP)**: Memindahkan tampilan timer ke jendela kecil yang selalu berada di paling depan (*always on top*) menggunakan `documentPictureInPicture` API.

* **Persistensi Data (`localStorage`)**: Menyimpan status dan stempel waktu sehingga timer tetap berjalan secara akurat saat halaman dimuat ulang.

## Cara Kerja Persistensi (`localStorage`)

Agar timer tidak ter-reset dan tetap akurat saat halaman di-*refresh*, **Dhane Stopwatch** menyimpan tiga data utama ke `localStorage`:

1. **`ms`**: Nilai penghitung timer saat terakhir kali disimpan.

2. **`isRunning`**: Status apakah timer sedang berjalan (`true`) atau dijeda (`false`).

3. **`lastUpdated`**: Stempel waktu (*timestamp*) dalam milidetik menggunakan `Date.now()`.

### Alur Pemulihan Data:

1. Saat halaman dibuka kembali, aplikasi membaca data dari `localStorage`.

2. Jika `isRunning` bernilai `true`, aplikasi menghitung selisih waktu yang berlalu selama halaman di-*refresh*:
   `selisih = Date.now() - lastUpdated`

3. Selisih waktu tersebut dikonversi ke satuan penghitung aplikasi (dibagi `10` karena interval berjalan setiap 10 ms), lalu ditambahkan ke nilai `ms`.

4. Tampilan layar diperbarui dan timer otomatis dilanjutkan.

> **Catatan PiP:** Saat halaman utama di-*refresh*, browser akan otomatis menutup jendela Picture-in-Picture dan mengembalikan elemen timer ke halaman utama. Untuk membuka kembali mode PiP, pengguna tetap perlu menekan tombol PiP karena API ini memerlukan interaksi langsung dari pengguna (*user gesture*).

## Persyaratan & Dukungan Browser

* Browser berbasis Chromium terbaru (Google Chrome, Microsoft Edge, Opera) yang mendukung **Document Picture-in-Picture API**.

* Dijalankan melalui server lokal (`localhost`) atau protokol `HTTPS`.

## Struktur File Sederhana

* `index.html` — Berisi struktur elemen timer (`#t`), pembungkus (`div`), dan tombol PiP (`#pipBtn`).

* `style.css` — Gaya tampilan stopwatch (akan disalin otomatis ke jendela PiP saat aktif).

* `script.js` — Logika timer, integrasi Picture-in-Picture, dan penyimpanan `localStorage`.