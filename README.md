# Website — GitHub Pages

Situs statis tanpa build step: HTML, CSS, dan satu file JS. Tidak ada `npm install`,
tidak ada kompilasi. Apa yang ada di folder ini adalah apa yang dikirim ke browser.

## Struktur

| File | Isi |
|---|---|
| `index.html` | Halaman utama. Semua teks ada di sini. |
| `styles.css` | Seluruh tampilan, termasuk tema terang/gelap. |
| `script.js` | Ganti tema, menu mobile, tahun footer. |
| `404.html` | Halaman yang muncul untuk URL salah. |
| `favicon.svg` | Ikon tab browser. |
| `.nojekyll` | Mematikan pemrosesan Jekyll. Jangan dihapus. |
| `CNAME` | Berisi `tulumtzg.my.id`. Jangan diubah kecuali domainnya berganti. |
| `robots.txt` | Aturan crawler. |
| `sitemap.xml` | Peta situs untuk mesin pencari. Perbarui kalau menambah halaman. |
## Cara ganti isi

1. Buka `index.html`, cari komentar `<!-- GANTI: ... -->`.
2. Sesuaikan nama merek, paragraf Tentang, kartu proyek, daftar tulisan, email, dan tautan GitHub.
3. Sesuaikan warna di `styles.css` bagian `:root` — cukup ubah `--accent`.
4. Jalankan lokal: `python3 -m http.server 8000` lalu buka `http://localhost:8000`.

Tidak perlu server khusus. File `.html` bisa dibuka langsung, tapi server lokal lebih
akurat untuk menguji path dan 404.

## Publikasi ke GitHub Pages

### 1. Buat repositori

```bash
cd website
git init -b main
git add .
git commit -m "Situs awal"
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

Repositori harus **publik** (GitHub Pages gratis hanya untuk repo publik).

### 2. Aktifkan Pages

GitHub → repositori → **Settings → Pages** → *Build and deployment*:

- **Source**: `Deploy from a branch`
- **Branch**: `main`, folder `/ (root)`
- Simpan, tunggu 1–2 menit.

Situs akan hidup di `https://USERNAME.github.io/NAMA-REPO/`.

### 3. Pasang domain sendiri

**Di GitHub:** Settings → Pages → *Custom domain* → isi domain → Save.
Centang **Enforce HTTPS** setelah DNS terverifikasi (bisa perlu beberapa jam).

**Di panel DNS registrar:**

Untuk domain utama (tanpa `www`), buat **A record**:

| Type | Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

Dan **AAAA record** (IPv6, opsional tapi disarankan):

| Type | Name | Value |
|---|---|---|
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

Untuk `www`, buat **CNAME**:

| Type | Name | Value |
|---|---|---|
| CNAME | `www` | `USERNAME.github.io` |

Lalu:

```bash
# CNAME sudah berisi domain. Cukup commit.
git add CNAME .nojekyll
git commit -m "Tambah domain"
git push
```

### 4. Verifikasi

```bash
dig +short tulumtzg.my.id A
curl -I https://tulumtzg.my.id
```

DNS bisa butuh sampai 24–48 jam. Kalau HTTPS belum aktif, tunggu — jangan
berulang kali menghapus dan memasang ulang domain.

## Catatan penting

- **Jangan pernah** commit token, API key, atau data pribadi. Semua isi repo publik bisa dibaca siapa pun.
- HTTPS hanya bisa diaktifkan setelah DNS mengarah ke GitHub.
- `CNAME` harus berisi satu baris domain saja. Tanpa `https://`, tanpa `/`.
- Kalau situs tampil 404 setelah push, cek: branch `main`, folder `/ (root)`, dan file `index.html` ada di root.
- Situs ini tidak memuat font, skrip, atau gambar dari server luar — tidak ada pelacakan, cepat dibuka di jaringan lambat.

## Lisensi

Kode situs: bebas dipakai. Untuk isi tulisan, tentukan sendiri — misalnya
CC BY-SA 4.0, atau tetap tertutup jika tidak ingin dibagikan.
