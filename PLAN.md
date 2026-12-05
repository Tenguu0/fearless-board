# Cloud9 x JetBrains: Sky's The Limit 2026 — Build Plan

Koordinator: subagent (spawn 5 Des 2026 ~22:28 WIB, perintah Zulfan "Gas aj semua").
Status: VERIFIKASI SELESAI (5 Des 2026). Riset pendukung (GRID data, JetBrains Air CLI,
Fearless Draft, blueprint specifics) didelegasikan ke subagent riset — menunggu laporan.

## Fakta terverifikasi (dibaca langsung dari halaman resmi, 5 Des 2026)

- Devpost: https://cloud9.devpost.com/ (juga https://c9.gg/hackathon)
- Rules: https://cloud9.devpost.com/rules (dibaca penuh 525 baris)
- Hadiah $25.000 cash: tiap kategori pemenang $6.000 / runner-up $2.000 (3 kategori),
  bonus Best AI-Powered Workflow Story $1.000. Tiap hadiah + gift card $100 Cloud9 Store
  + 1 thn JetBrains All Products Pack; pemenang kategori + tiket GDC + trip GDC (flight
  + hotel, pemenang urus visa AS sendiri; bila tak bisa hadir, hadiah GDC hangus tapi
  cash tetap). Satu proyek max 1 hadiah kategori + 1 bonus.
- Deadline submit: 12 Jan 2027 11:00 PT = 13 Jan 2027 02:00 WIB.
  Judging 27 Jan–3 Feb 2027; pemenang ~8 Feb 2027.
- Eligibility: 18+, individu/tim/organisasi. TIDAK terbuka untuk residen negara yang
  dilarang hukum AS / OFAC (Brazil, Quebec, Russia, Crimea, Cuba, Iran, North Korea,
  dst.). **Indonesia TIDAK ada di daftar eksklusi → eligible.** Pemenang non-AS
  kemungkinan diminta W-8BEN; hadiah dikirim ≤60 hari setelah formulir lengkap.
- WAJIB pakai minimal satu tool JetBrains (IDE IntelliJ/PyCharm/WebStorm/Rider/DataGrip,
  JetBrains Air, atau Junie). Stage One pass/fail: cocok tema + "reasonably applies
  the required JetBrains tools". Repo dianjurkan menyertakan folder .idea / .junie /
  .air sebagai bukti pendukung.
- Tiap pendaftar dapat 1 kode All Products Pack + 1 kode AI Ultimate (selama stok ada),
  dikirim via email ≤5 hari kerja setelah registrasi. AI Ultimate butuh lisensi IDE /
  All Products Pack / trial / EAP untuk aktivasi. Lisensi student TIDAK valid.
- Kriteria judging Stage Two (bobot SAMA, 5 kriteria; tie-break mulai dari #1):
  1. Technological Implementation (seberapa dalam/terampil pemakaian JetBrains tools;
     implementasi nyata, non-trivial)
  2. Design (produk lengkap & koheren, bukan sekadar proof of concept)
  3. Potential Impact (masalah nyata, audiens nyata, solusi terbukti di demo)
  4. Quality of the Idea (kreatif/novel, beda dari yang sudah ada)
  5. Presentation (video demo jelas end-to-end, pitch komunikatif)
- Bonus prize dinilai dari seberapa jelas/lengkap submission menunjukkan pemakaian
  JetBrains IDEs / Junie / JetBrains Air.
- Submit: repo publik GitHub/GitLab/Bitbucket + LICENSE open-source (terdeteksi, tampil
  di About); deskripsi teks (fitur + tool JetBrains yang dipakai + peran masing-masing);
  link demo jalan (website) atau build yang bisa diakses juri; video demo <3 menit,
  publik di YouTube; methodology write-up; kategori yang dipilih; bonus opsional =
  URL langsung ke dokumen (boleh `AI_SHOWCASE.md` di repo).
- Proyek harus BARU atau di-update signifikan setelah 17 Nov 2026. Semua materi
  dalam Bahasa Inggris (atau disertai terjemahan Inggris).
- Proyek yang terinspirasi judul Riot WAJIB patuh kebijakan developer Riot dan pakai
  nama/artwork/aset ORISINAL (bukan recreate konten Riot).
- Pendaftar Devpost saat riset: ~2.196 (5 Des sore WIB).

## Kategori yang dipilih: Category 2 (LoL) — Macro Scouting & Draft Management

Blueprint yang diikuti: **Modular Draft Organizer supporting Fearless Draft rules**
(alternatif blueprint: automated Macro Scouting Tool).

### Konsep: "Fearless Board" — Fearless Draft Organizer untuk pelatih LoL pro
Masalah nyata: format Fearless Draft (2025) membuat champion yang sudah dipick di
game sebelumnya dalam satu seri TIDAK BOLEH dipick lagi — pool champion menyusut tiap
game dan pelatih masih mengandalkan spreadsheet. Tool ini menggantikan spreadsheet itu.

Fitur inti (rencana):
1. Draft board interaktif best-of-5 dengan aturan Fearless: champion yang terpick di
   game sebelumnya otomatis terkunci (exhausted) di game berikutnya; ban per game
   mengikuti format standar.
2. Series state: skor seri, side selection (blue/red) per game, riwayat pick/ban
   tiap game.
3. Champion pool browser (data Riot Data Dragon, CDN gratis tanpa API key):
   filter role, search, champion yang masih tersedia vs exhausted.
4. Panel scouting: catatan per tim / per pemain (tendensi champion, comfort picks),
   tersimpan lokal.
5. Macro notes per game + export draft sheet (printable/shareable) untuk dibawa ke stage.
6. Saran draft ringan: sorot champion yang "aman" (belum dipakai lawan, cocok dengan
   komposisi) — berbasis data statis, tanpa klaim AI generatif berlebihan.

### Kenapa konsep ini (criteria-first)
- Implementation: logika Fearless + state seri multi-game = non-trivial, nyata.
- Design: satu produk koheren (bukan demo potongan).
- Impact: audiens jelas (pelatih LoL pro), masalah spesifik (spreadsheet chaos),
  solusi terbukti lewat demo draft seri penuh.
- Idea: Fearless masih baru (2025); tool khusus Fearless masih langka.
- Presentation: draft board sangat visual — demo video 3 menit mudah dibuat.

### Tech stack (rencana)
- Vite + React + TypeScript, static build → hosting GitHub Pages (link demo jalan).
- Data champion: Riot Data Dragon CDN (gratis, tanpa key), versi patch di-pin.
- Proyek WebStorm/IntelliJ (.idea di-commit sebagai bukti JetBrains tool).
- LICENSE MIT. README + METHODOLOGY.md + AI_SHOWCASE.md (bonus $1.000).

## Hal yang masih menunggu (subagent riset)
- ~~Submission Specifics blueprint persis Cat 2 & Cat 3.~~ ✅ DITERIMA 5 Des 22:31 WIB
- ~~GRID data: repo, format, butuh key/signup atau tidak.~~ ✅ DITERIMA
- ~~JetBrains Air: apakah ada CLI/API yang bisa dipakai agen + cara klaim trial 2 bulan.~~ ✅ DITERIMA (sebagian — lihat bawah)
- ~~Aturan Fearless Draft persis + Data Dragon URL/format.~~ ✅ DITERIMA
- ~~Pemenang 2025 per kategori (referensi).~~ ✅ DITERIMA

## Update riset 5 Des 22:31 WIB — temuan kunci + revisi konsep

### Submission specifics (https://cloud9.devpost.com/details/submission-specifics)
5 item submit: (1) Working Project, (2) Code Repository, (3) Demo Video ≤3 mnt
YouTube publik, (4) Methodology write-up, (5) Tooling Explanation (tool JetBrains
apa + peran masing-masing). GRID opsional di semua kategori. Editor lain BOLEH
dipakai di samping JetBrains tool. Cat 3: Rider "highly recommended".
Cat 2 yang dicari juri: jawaban atas "What pick/ban tendencies repeat most often
for this opponent?" dan "How does the opponent's draft strategy shift in a Fearless
Draft Game 3, 4, or 5 scenario?" Naik level (resmi): insight "How to Win" berbasis
data (contoh: "Opponent X picks Sejuani 70% in Game 1. If we ban Sejuani, their
Fearless win-rate in Game 2 drops by 15%") + Live Draft Winrate Impact.

### GRID data — repo cloud9esports/stl-hackathon-2026-grid-starter (publik)
- Clone TANPA API key/signup. LoL: 745 series / 1.741 game, musim 2025–2026
  (LCK, LEC, LTA North/South, LCS; Cloud9 tampil sebagai Cloud9 Kia LCS).
- Format: tiap series = `events_{seriesId}_grid.jsonl.zst` (JSON Lines, Zstandard).
  Event pick/ban: `team-picked-character` / `team-banned-character`, juga
  `draftActions` di full state. Meta: 6 CSV di `meta/` + `series.csv` per game.
- Repo penuh ~1,4 GB; decompressed jauh lebih besar — WAJIB streaming .zst,
  jangan decompress ke disk. Pakai sparse checkout (LoL saja).
- LISENSI: proprietary, hanya untuk build selama hackathon, NO redistribution,
  NO commercial use. **JANGAN PERNAH commit file .zst/.jsonl/parquet/duckdb ke
  repo proyek.** Clone di samping repo proyek + .gitignore. Yang boleh di-commit:
  kode, chart, screenshot, HASIL AGREGAT.
- Caveat: 58 series valid:false (18 LoL) — cek `session_valid` di meta/games.csv;
  3 file berisi dua feed session (LoL 2885343 session 2 fragmen invalid); ada map
  restart/abandoned + rollback (event `!`); join tim pakai ID, bukan nama.
- Pesaing sudah ada di niche ini: repo publik `Joe-Simo/draftledger`,
  `Khozhijon/fearless-ledger`, `jalnanco/c9-fearless-nexus` — semuanya baca repo
  GRID dari luar repo proyek.

### JetBrains Air
- Orkestrasi banyak AI coding agent (Claude, Codex, Gemini, Copilot, Junie,
  OpenCode via ACP). Jalur: plugin IDE, web (air.jetbrains.cloud), CLI
  "Air Gateway" (membawa agen terminal ke Air). TIDAK ditemukan API publik
  untuk drive headless — Air adalah lapisan orkestrasi/UI.
- Gratis: "Air includes free AI with the Junie Lite configuration" (butuh
  JetBrains Account). Tier gratis sekunder: $0, 3 AI credits/bulan (BELUM
  terkonfirmasi resmi; jangan asumsikan soal kartu kredit).
- Klaim trial: BUKAN dari halaman khusus — dari EMAIL setelah registrasi Devpost
  (1 kode All Products Pack + 1 kode AI Ultimate per pendaftar, selama stok ada,
  ≤5 hari kerja). Durasi "2 bulan" terkonfirmasi untuk edisi sebelumnya (blog
  JetBrains 16 Apr 2026), BELUM terkonfirmasi eksplisit untuk edisi 2026.
- Junie CLI (Beta) ada — agen terminal, LLM-agnostic, BYOK.

### Fearless Draft — aturan persis (terkonfirmasi multi-sumber)
- Champion yang di-PICK di game sebelumnya dalam satu seri TIDAK BOLEH di-pick
  lagi oleh tim mana pun di sisa seri (Bo3/Bo5). BAN tidak carry over (champion
  yang hanya di-ban boleh di-pick di game berikut).
- Pool unavailable: G1=10, G2=20, G3=30, G4=40, G5=50 (ban fresh + pick terkunci).
- Varian Soft Fearless (liga amatir): kunci hanya untuk tim yang mem-pick-nya.
  Tool dukung Full (default pro) + toggle Soft.
- Data Dragon (gratis, tanpa key): versions.json, champion.json, champion detail,
  img/champion/{id}.png. Perhatian: ID internal vs nama display (MonkeyKing =
  Wukong, Nunu = Nunu & Willump, Renata = Renata Glasc); pakai field key/id.

### Pemenang 2025 (180 proyek dari 2.293 pendaftar)
- Cat 2 (kategori lama) dimenangkan "Cloud9 Draft Assistant" (James Landry) —
  AI draft predictor dari data historis. Cat 1: C9 StratOS (assistant coach).
  Cat 3: Junie's Arcade (fan game, dimainkan live di booth GDC).
- IMPLIKASI: simulator pick/ban polos SUDAH pernah menang → diferensiasi WAJIB
  di Fearless pool-shrinking G3–G5 + insight "How to Win" dari DATA NYATA +
  win-rate live — bukan sekadar simulator.

### REVISI KONSEP — "Fearless Board" v2 (data-driven)
Simulator tetap jadi shell interaktif, tapi pembeda utamanya adalah
**Tendency Engine dari data GRID nyata**:
1. Agregat dari 1.741 game LoL: pick/ban rate per champion (overall, per tim —
   fokus Cloud9 Kia + lawan-lawan LCS/LCK/LEC — dan per nomor game G1–G5).
2. Insight "How to Win" ala contoh resmi (tendensi lawan + efek ban terhadap
   win-rate Fearless game berikut).
3. Model win-rate draft sederhana dari hasil game historis (komposisi pick →
   probabilitas menang), tampil live selama draft berjalan.
4. Hanya AGREGAT yang di-commit ke repo (JSON); data mentah tetap di luar repo.
Pipeline: clone GRID (sparse, LoL saja) → stream .zst via Python zstandard →
agregasi → `src/data/aggregates/*.json`.

## Blocker — GRID data (5 Des 22:35 WIB, BUTUH PERSETUJUAN ZULFAN)
Clone repo GRID starter (`cloud9esports/stl-hackathon-2026-grid-starter`,
publik, tanpa key) SELESAI (sparse, hanya `meta/` ter-checkout, 6,6 MB di
`~/workspace/hackathons/grid-data/`) — TAPI hasil exec-nya kena
**execution-risk check**: konten repo itu bisa menjalankan kode saat diproses
(hooks/filter), jadi saya DILARANG memproses isinya (git di dalamnya, extract/
streaming .zst, import/agregasi, copy ke repo proyek) tanpa persetujuan eksplisit
Zulfan dalam kata-kata biasa. Repo dibiarkan diam di disk, tidak disentuh.
- Dampak: Tendency Engine dari data GRID (pembeda utama konsep v2) TERJEDA.
- Yang tetap jalan tanpa GRID: simulator Fearless Draft + Data Dragon (data
  champion publik — fetch champion.json OK: 172 champion, patch 15.23.1).
- Tindakan: parent diminta tanyakan ke Zulfan apakah boleh memproses repo data
  GRID (clone dari Cloud9/GRID resmi, hanya streaming file .zst untuk agregasi
  pick/ban, TIDAK commit data mentah ke repo proyek). Bila "ya", lanjutkan
  pipeline agregasi; bila "tidak", konsep tetap simulator + insight dari data
  publik lain (Oracle's Elixir / Data Dragon saja).
- Catatan teknis: modul Python `zstandard` belum terinstal di VM; tidak
  diinstal dulu (hanya dibutuhkan untuk pipeline GRID).
- REGISTRASI Devpost ke hackathon ini (tombol "Join Hackathon") — Zulfan yang klik
  (akun Devpost zulfanam02 sudah ada). Kode trial JetBrains datang via email ≤5 hari
  kerja setelah registrasi → daftar SEGERA supaya kode tiba jauh sebelum deadline.
- Upload video demo ke YouTube (akun Zulfan) saat submit — parent/Zulfan yang lakukan.
- Submit Devpost HANYA setelah Zulfan tap setuju (preview dulu).

## Timeline
- 5 Des 2026: verifikasi + plan (selesai). Riset pendukung jalan.
- Berikutnya: bangun inti app (draft board + Fearless engine + Data Dragon),
  polish, demo video (ffmpeg screen record), preview ke Zulfan, submit sebelum
  13 Jan 2027 02:00 WIB (target internal: 10 Jan 2027).
