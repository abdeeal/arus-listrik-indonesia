# Arus | Produksi listrik Indonesia, 2015–2024

Dashboard ini menjawab dua pertanyaan. Bagaimana produksi listrik Indonesia berubah dalam satu dekade? Sumber energi mana yang paling besar kontribusinya setiap tahun?

Pada 2024, Indonesia menghasilkan 371,54 TWh listrik. Batu bara menyumbang 228,43 TWh (61,5%). Produksi terbarukan naik dari 65,20 TWh pada 2023 menjadi 67,21 TWh pada 2024. Namun, porsinya turun dari 18,60% menjadi 18,09% karena total produksi tumbuh lebih cepat.

## Cara membaca grafik

- **Grafik garis** menunjukkan produksi nasional dalam terawatt-jam (TWh) sepanjang 2015–2024. Titik besar menandai tahun pilihan. Sumbu vertikal dimulai dari 200 TWh agar perubahan tahunan terlihat.
- **Diagram lingkaran** membandingkan porsi energi fosil dan terbarukan pada tahun pilihan. Persentase dihitung dari produksi kelompok dibagi produksi nasional.
- **Grafik batang** mengurutkan delapan sumber listrik dari terbesar ke terkecil. Biru tua menandai fosil dan hijau menandai terbarukan. Angka di ujung batang memakai satuan TWh.

Pilih tahun untuk memperbarui ringkasan, grafik, dan sorotan. Arahkan penunjuk atau ketuk grafik untuk melihat nilai. Tabel dan unduhan CSV mencakup semua tahun tampilan.

## Sumber dan pengolahan

[Our World in Data, Energy Data](https://github.com/owid/energy-data) · [CSV asli](https://raw.githubusercontent.com/owid/energy-data/master/owid-energy-data.csv) · [Definisi kolom dan sumber](https://github.com/owid/energy-data/blob/master/owid-energy-codebook.csv)

Salinan CSV tanggal 18 Desember 2026 disimpan secara lokal dalam data/ dan tidak disertakan di GitHub. Untuk reproduksi, simpan CSV asli sebagai data/owid-energy-data.csv. Data mencatat produksi listrik tahunan per negara, bukan konsumsi atau kapasitas pembangkit. Skrip src/olah.py memilih Indonesia dan memeriksa jumlah produksi delapan sumber terhadap total nasional. Tahun 2014 hanya menjadi dasar perhitungan pertumbuhan 2015.

Total menggunakan electricity_generation dan terbarukan menggunakan renewables_electricity. Fosil dihitung sebagai selisih keduanya karena produksi nuklir Indonesia nol pada periode ini. Komponen terbarukan lain memakai other_renewable_exc_biofuel_electricity agar bioenergi tidak dihitung dua kali. Pertumbuhan tahunan adalah perubahan produksi dibagi produksi tahun sebelumnya. Perubahan porsi dinyatakan dalam poin persentase. Perhitungan menggunakan angka sebelum pembulatan tampilan.

## Menjalankan aplikasi

Buka index.html di peramban atau jalankan `python3 -m http.server 8000` dari folder proyek dan akses http://localhost:8000. HTML, CSS, JavaScript, Chart.js (MIT), dan Plus Jakarta Sans (OFL) tersedia secara lokal. Tidak perlu proses build. Untuk membuat ulang src/data.js dari CSV, jalankan `python3 src/olah.py`.

## Publikasi

[Repositori GitHub](https://github.com/abdeeal/arus-listrik-indonesia). Untuk Vercel, impor repositori sebagai proyek statis dengan direktori utama proyek sebagai root dan tanpa perintah build.
