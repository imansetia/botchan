# botchan.tech

Situs portofolio Botchan: Astro statis, tayang di GitHub Pages dari branch `main`.

```
npm install
npm run dev      # pratinjau lokal
npm run build    # hasil di dist/
```

| Berkas | Isi |
|---|---|
| `src/pages/index.astro` | Beranda: teks tiap perhentian di danau |
| `src/scripts/lake.js` | Menghubungkan guliran dengan teks dan kamera |
| `src/scripts/lake-scene.js` | Danau 3D dan lima adegan karya |
| `src/content/projects/*.md` | Isi halaman proyek |
| `DESIGN.md`, `PRODUCT.md`, `CREDITS.md` | Aturan desain, aturan isi, sumber gambar dan huruf |

Setiap push ke `main` langsung diterbitkan lewat `.github/workflows/deploy.yml`.
