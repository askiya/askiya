# Santriman Studios — Profile README Generator (`askiya`)

Generator lokal (zero dependency) untuk membangun `README.md` utama dan seluruh **animated SVG bento cards** di `profile/dist/cards/` tanpa bergantung pada server API eksternal yang rawan *down*.

## Menjalankan Lokal

```bash
cd profile
npm run build:offline   # Render dari data/stats.json (cepat, tanpa internet)
npm run build           # Tarik data live GitHub + render ulang + update README.md
npm test                # Jalankan self-check (ukuran <=150KB, keamanan SVG, squircle, valid links)
```

## Edit Konten

- **Data profil & 36+ katalog proyek**: edit `profile/data/profile.json`
- **Layout halaman**: edit `profile/templates/README.md` (**jangan edit root `README.md` secara manual**)
- **Token warna & geometri**: edit `profile/src/render/theme.mjs`

## Menghitung Kontribusi Private Repo (Opsional)

Secara default, GitHub Actions memakai `GITHUB_TOKEN` bawaan (hanya menghitung kontribusi publik).  
Agar kontribusi dari *private repo* ikut terhitung di angka total (**tanpa pernah membocorkan nama repo privat**):

1. Buka GitHub → **Settings → Developer settings → Personal access tokens → Tokens (classic)**
2. Buat token baru dengan centang `repo` + `read:user`
3. Simpan di repo `askiya/askiya` → **Settings → Secrets and variables → Actions → New repository secret**
4. Nama secret: `PROFILE_TOKEN`
