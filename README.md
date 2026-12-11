# Website LEGALORA

Website statis (HTML, CSS, JS). Tidak perlu install apa pun.

## Mengubah data
Buka `app.js`, bagian `CFG` paling atas: isi `instagram` dan `facebook`, ganti nomor/email bila perlu.
Layanan, artikel, dan FAQ ada di bagian bawahnya.

## Deploy ke GitHub Pages
1. Buat repository baru di github.com (public), misal `legalora-website`.
2. Klik **uploading an existing file**, upload SEMUA isi folder ini (index.html, styles.css, app.js, folder assets, dll), lalu **Commit changes**.
3. Buka **Settings > Pages**. Pada **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, klik **Save**.
4. Tunggu 1-2 menit. Website tampil di `https://USERNAME.github.io/legalora-website/`.

Domain sendiri: di **Settings > Pages > Custom domain**, isi domain Anda lalu atur DNS sesuai petunjuk GitHub.
