/* ============================================================
   Portfolio — Panji Vatorrohman
   Data-driven renderer: all content lives in DATA below.
   Source: Canva deck "Portfolio Panji Vr 2025/2026" (64 pages).
   ============================================================ */

const DATA = {
  profile: {
    name: "Panji Vatorrohman",
    base: "Ponorogo, Jawa Timur",
    email: "panjivrr@gmail.com",
    whatsappDisplay: "+62-851-5750-3744",
    whatsappLink: "https://wa.me/6285157503744",
    linkedin: "https://www.linkedin.com/in/panji-vatorrohman-16ab65233",
    instagram: "https://instagram.com/Panji_vr165",
    instagramHandle: "@Panji_vr165"
  },

  /* About Me — teks deck halaman 2. Kalimat terakhir versi deck yang
     menyebut "Billa Bakery" (sisa template) dibuang atas keputusan
     kurasi; paragraf berakhir di "marketplace." */
  about: [
    "Hello, my name is <strong>Panji Vatorrohman</strong> — Creative Director | Graphic Designer | Branding Specialist.",
    "Saya adalah graphic designer dengan lebih dari delapan tahun pengalaman dalam konten visual, desain branding, fotografi dasar, dan videografi. Terbiasa bekerja cepat, berorientasi deadline, dan detail-oriented. Saya menguasai Adobe Photoshop, Illustrator, Premiere Pro, After Effects, serta CorelDRAW, dengan pemahaman kuat mengenai teori warna, tipografi, dan komposisi visual. Saya juga berpengalaman dalam digital marketing dan pembuatan konten untuk Instagram, TikTok, Reels, dan marketplace.",
    "Tools yang saya pakai sehari-hari: Adobe Photoshop, Illustrator, Premiere Pro, After Effects, CorelDRAW, CapCut, SketchUp, dan Meta untuk digital marketing."
  ],

  facts: [
    { k: "Nama", v: "Panji Vatorrohman" },
    { k: "Peran", v: "Creative Director | Graphic Designer | Branding Specialist" },
    { k: "Pengalaman", v: "8+ tahun desain & konten visual" },
    { k: "Email", v: "panjivrr@gmail.com" },
    { k: "WhatsApp", v: "+62-851-5750-3744" }
  ],

  expertise: [
    "Creative Direction", "Digital Marketing", "Visual Design",
    "Graphic Design", "Logo Design", "Social Media Marketing",
    "Printing & Production", "Content Creation", "Website Design",
    "Brand Strategy", "Copywriting", "Photography"
  ],

  sections: [
    {
      id: "experience", no: "Profile",
      title: 'Work <em>Experience</em>',
      intro: "Pengalaman kerja dan pendidikan saya sejauh ini.",
      blocks: [
        { type: "lists", items: [
          { h: "Creative Director — Lochomotiv Creative Service", li: ["2024 – 2025"] },
          { h: "Co-Founder & Creative Lead — Studio Kunci Sukses", li: ["2022 – 2024"] },
          { h: "Graphic Designer — Nun Qur'an Learning Center", li: ["2020 – 2022"] },
          { h: "Graphic Designer & Community Engagement — Komunitas Kaum Rebahan Indonesia (KRI)", li: ["Nov 2021 – Mar 2022"] },
          { h: "Graphic Designer & Community Engagement — Komunitas Cryptosiast Indonesia", li: ["Nov 2022 – 2024"] },
          { h: "Education — PM Arrisalah International College", li: ["High School Diploma, Islamic Studies", "2017 – 2020"] },
          { h: "Education — Online Design Learning", li: ["Certificate in Graphic Design", "2020 – 2023"] }
        ]}
      ]
    },
    {
      id: "creative-director", no: "02",
      title: 'Creative <em>Director</em>',
      intro: "Arah kreatif untuk event, perayaan daerah, dan city branding Ponorogo.",
      blocks: [
        { type: "cards", items: [
          {
            project: "HUT Ponorogo 528th",
            client: "Pemerintah Kabupaten Ponorogo",
            role: "Assistant Creative Director",
            scope: "Key Visual Development (revamp + refinement), Proposal Deck Design & Narrative Structure, 3D Venue Design (Gate, Stage, Expo Layout, Parade Route), Social Media Visual Direction, On-ground Creative Supervision, Team Lead (10-person creative unit)",
            keterangan: "Sebagai Asisten Direktur Kreatif untuk HUT Ponorogo 528 – “Serenade Langit Tembaga”, saya menyempurnakan Key Visual acara dan membangun kembali sistem visual untuk memperkuat identitas budayanya. Saya mendukung Direktur Kreatif dengan mengembangkan Power Graphic, visual dek proposal, dan desain tempat 3D untuk panggung, gerbang, pameran, dan alur parade. Saya memimpin tim kreatif beranggotakan 10 orang yang bertanggung jawab atas media sosial, desain, dan dokumentasi lengkap sepanjang pekan festival. Saya mengawasi pelaksanaan di lapangan untuk memastikan setiap elemen visual—publikasi, branding, segmen budaya, dan instalasi lokasi—sesuai dengan konsep yang telah disetujui. Secara keseluruhan, saya memastikan visi kreatif dijalankan secara konsisten dari perencanaan hingga implementasi akhir, sehingga menghasilkan pengalaman acara yang kohesif dan beresonansi secara budaya.",
            kv: "528 <em>Ponorogo</em>", kvSub: "Serenade Langit Tembaga",
            chips: ["Key Visual", "3D Venue", "Team Lead 10 Orang"]
          },
          {
            project: "RingTarkam Part.3 Ponorogo 2025",
            role: "Creative Director",
            scope: "Creative Director, Digital Campaign Strategy, Content Direction, On-Ground Creative Supervision, Graphic Design",
            keterangan: "Proyek ini merupakan bagian dari upaya Ponorogo untuk menjadikan RingTarkam sebagai ajang pertarungan yang diakui secara nasional serta memperkuat identitas digital wilayah tersebut. Sebagai Direktur Kreatif, saya memimpin seluruh arahan kreatif dalam semua aspek pengembangan konsep, strategi konten, narasi visual, dan eksekusi di lapangan. Saya merancang strategi kreatif yang komprehensif untuk membentuk identitas RingTarkam—mulai dari alur cerita dan ritme konten digital hingga nada visual, sistem branding, dan komunikasi lintas platform. Peran saya berfokus pada transformasi kehadiran RingTarkam menjadi pengalaman kreatif yang terintegrasi: memandu pembuatan konten secara real-time, mengarahkan pengambilan gambar sinematik, menyusun fase-fase kampanye, menyempurnakan konsistensi visual merek, dan memastikan setiap hasil—mulai dari Instagram Reels dan TikTok Shorts hingga siaran langsung YouTube—menyampaikan identitas yang kuat dan mudah dikenali. Arah kreatif ini menghasilkan pertumbuhan multi-platform yang signifikan, momen pertarungan mingguan yang viral, serta penguatan posisi budaya bagi Ponorogo melalui merek RingTarkam.",
            kv: "Ring<em>Tarkam</em> Part.3", kvSub: "Professional & Influencer Fight Event",
            chips: ["Fight Event", "Campaign Strategy", "Live Content"]
          },
          {
            project: "Glow Night Run Ponorogo Vol.1 & Vol.2",
            role: "Creative Director",
            scope: "Creative Management, Visual Direction, 3D Venue, Event Concepting, Social Media Timeline, Ticketing Coordination, On-ground Implementation",
            keterangan: "Side Event HUT Ponorogo 528th (Vol.1) dan Side Event RingTarkam Part.3 (Vol.2). Saya memimpin seluruh arahan kreatif untuk Glow Night Run Ponorogo Vol. 1 dan 2—mulai dari konsep acara dan pengembangan visual utama hingga pelaksanaan di lapangan. Saya merancang tata letak tempat 3D, alur, dan sistem visual, serta mengoordinasikan tim kreatif yang terdiri dari 9 orang untuk desain, publikasi, dan materi cetak. Saya juga berkolaborasi dengan tim situs web tiket untuk mengelola jadwal acara, alur pendaftaran, strategi penjualan racepack, dan memastikan setiap elemen visual serta pengalaman mengikuti rencana kreatif secara konsisten.",
            kv: "Glow Night <em>Run</em>", kvSub: "Vol.1 & Vol.2 — Ponorogo",
            chips: ["Night Run", "3D Venue", "Ticketing"]
          },
          {
            project: "Pasaran — Pesona Bazar Ramadhan",
            role: "Creative Director",
            scope: "Creative Director, Event Concepting, Visual Direction, Content Strategy, Layout & Design, Supervision, Graphic Design",
            keterangan: "Saya memimpin arahan kreatif keseluruhan untuk Pasaran (Pesona Bazar Ramadan), mengembangkan konsep inti acara, visual utama, dan sistem identitas visual yang komprehensif. Saya merancang alur tata letak untuk stan, panggung, dan area publik, serta mengawasi semua materi branding, termasuk poster, signage, dan aset media sosial. Saya mengoordinasikan tim kreatif untuk menghasilkan konten publikasi dan memastikan konsistensi visual bertema Ramadan di semua platform. Saya juga mengawasi implementasi di lokasi untuk menjaga keselarasan antara rencana kreatif, pengalaman pengunjung, serta tujuan budaya dan komersial acara.",
            kv: "<em>Pasaran</em>", kvSub: "Pesona Bazar Ramadhan — Gedung Melati, 7–26 Maret 2025",
            chips: ["Night Market", "Ramadhan", "Identity System"]
          },
          {
            project: "Pancasila Night",
            client: "Pemerintah Kabupaten Ponorogo",
            role: "Creative Director",
            scope: "Creative Director, Campaign & Event, Concepting, Visual Direction, Content Strategy, Copywriter & Story Board, Supervision, Graphic Design",
            keterangan: "Sebagai Direktur Kreatif untuk Pancasila Night, saya merancang seluruh kerangka kreatif untuk perayaan malam bebas kendaraan ini yang bertepatan dengan Hari Lahir Pancasila. Saya merancang konsep visual, strategi kampanye, dan materi promosi untuk menghadirkan perayaan yang berkesan dan inklusif. Saya memimpin tim kreatif dalam mengembangkan narasi visual yang mencerminkan nilai-nilai Pancasila, mengawasi produksi konten, dan memastikan setiap elemen acara—mulai dari panggung, parade budaya, hingga instalasi publik—sesuai dengan konsep yang telah disetujui. Peran saya juga mencakup penyusunan storyboard, pengarahan pengambilan gambar, dan pengawasan di lapangan untuk memastikan pengalaman pengunjung yang kohesif dan bermakna. Hasilnya adalah sebuah perayaan yang sukses menggabungkan hiburan, edukasi, dan kebanggaan budaya, serta memperkuat identitas Ponorogo sebagai kota yang menjunjung tinggi nilai-nilai Pancasila.",
            kv: "Pancasila <em>Night</em>", kvSub: "Car Free Night Celebration",
            chips: ["Car Free Night", "Campaign", "Storyboard"]
          },
          {
            project: "Job Fair Ponorogo 2024",
            client: "Kementerian Ketenagakerjaan RI → Dinas Tenaga Kerja Ponorogo 2024",
            role: "Creative Director",
            scope: "Creative Director, Visual Development, Graphic Design",
            keterangan: "Sebagai Direktur Kreatif untuk Job Fair Ponorogo 2024, saya memimpin pengembangan visual dan komunikasi acara yang diselenggarakan oleh Kementerian Ketenagakerjaan RI bersama Dinas Tenaga Kerja Ponorogo. Saya merancang key visual, materi promosi, dan sistem identitas visual untuk menarik pencari kerja dan perusahaan. Saya mengawasi produksi konten digital dan cetak, memastikan konsistensi branding, serta mengarahkan tim kreatif dalam pelaksanaan di lapangan. Acara ini menjadi wadah penting bagi pencari kerja di Ponorogo untuk bertemu langsung dengan berbagai perusahaan dan peluang kerja.",
            kv: "Job Fair <em>2024</em>", kvSub: "Ayo Kerjo Ben Uripe Mulyo — PCC, 20–21 September 2024",
            chips: ["Key Visual", "Event Branding"]
          },
          {
            project: "HUT Ponorogo 528 (Documentary Series)",
            role: "Art Director",
            scope: "Art Director, Visual Development, Story & Scene Treatment, Cultural Interpretation, Graphic & Title Sequence Design",
            keterangan: "Serial dokumenter Parade Serenade Langit Tembaga – Documentary Trilogy (“Wit Kalpataru”, “Tirta Amerta Lan Siti Suci”, “Nandur ing Alam Kesedaya”). Sebagai Direktur Seni, saya menerjemahkan visi Direktur Kreatif ke dalam sistem visual dan produksi yang terperinci. Proyek ini memerlukan pengambilan gambar tanah dan air suci dari seluruh 21 Kecamatan bersama dengan ritual Kalpataru untuk membangun narasi budaya yang terpadu. Dengan waktu produksi kurang dari satu minggu, saya merancang alur kerja multi-lokasi yang terkoordinasi dengan memobilisasi talenta muda dari setiap distrik untuk merekam momen-momen penting. Saya mengawasi pengarahan visual, penyempurnaan narasi, simbolisme budaya, dan rangkaian prosesi upacara sebelum benda-benda sakral diarak dan ditanam di jantung Ponorogo. Sepanjang proses ini, saya memimpin para editor, videografer, pengarah musik, perancang gerak, dan desainer grafis untuk memastikan setiap elemen selaras dengan rencana kreatif.",
            kv: "Serenade <em>Langit Tembaga</em>", kvSub: "Documentary Trilogy — 21 Kecamatan",
            chips: ["Documentary", "Art Direction", "Cultural"]
          },
          {
            project: "NOAH SIDE/B — Sally Sendiri (Eps. 7)",
            client: "NOAH SIDE/B x POPS World Wide",
            role: "Creative Director",
            scope: "Creative Director, Script & Story Board, Graphic Design",
            keterangan: "City Branding Ponorogo — Watu Semaur, Ponorogo. Sebagai Direktur Kreatif untuk episode ini, saya merancang konsep visual dan narasi untuk menampilkan keindahan Watu Semaur, Ponorogo, dalam serial NOAH SIDE/B. Saya menyusun storyboard, mengarahkan pengambilan gambar, dan memastikan setiap adegan mencerminkan suasana lagu ‘Sally Sendiri’ serta karakter kota Ponorogo. Saya bekerja sama dengan tim produksi, musisi, dan kru lokal untuk menciptakan pengalaman visual yang autentik dan sinematik, sekaligus mempromosikan destinasi wisata Ponorogo kepada penonton yang lebih luas. (993.192 views di YouTube, tayang perdana 10 Sep 2025.)",
            kv: "NOAH <em>SIDE/B</em>", kvSub: "Eps. 7 — Sally Sendiri, Watu Semaur",
            chips: ["City Branding", "Music Video", "993K Views"]
          },
          {
            project: "NOAH SIDE/B — Hari Yang Cerah Untuk Jiwa Yang Sepi (Eps. 8)",
            client: "NOAH SIDE/B x POPS World Wide",
            role: "Creative Director",
            scope: "Creative Director, Script & Story Board, Graphic Design",
            keterangan: "City Branding Ponorogo — Telaga Ngebel, Ponorogo. Sebagai Direktur Kreatif untuk episode ini, saya merancang konsep visual dan narasi untuk menampilkan keindahan Telaga Ngebel, Ponorogo, dalam serial NOAH SIDE/B. Saya menyusun storyboard, mengarahkan pengambilan gambar, dan memastikan setiap adegan mencerminkan suasana lagu ‘Hari Yang Cerah Untuk Jiwa Yang Sepi’ serta karakter kota Ponorogo. Saya bekerja sama dengan tim produksi, musisi, dan kru lokal untuk menciptakan pengalaman visual yang autentik dan sinematik, sekaligus mempromosikan destinasi wisata Ponorogo kepada penonton yang lebih luas. (658.281 views di YouTube, tayang perdana 16 Sep 2025.)",
            kv: "NOAH <em>SIDE/B</em>", kvSub: "Eps. 8 — Telaga Ngebel",
            chips: ["City Branding", "Music Video", "658K Views"]
          },
          {
            project: "NOAH SIDE/B — Lihat Langkahku (Eps. 9)",
            client: "NOAH SIDE/B x POPS World Wide",
            role: "Creative Director",
            scope: "Creative Director, Script & Story Board, Graphic Design",
            keterangan: "City Branding Ponorogo — Bukit Kuik, Ponorogo. Sebagai Direktur Kreatif untuk episode ini, saya merancang konsep visual dan narasi untuk menampilkan keindahan Bukit Kuik, Ponorogo, dalam serial NOAH SIDE/B. Saya menyusun storyboard, mengarahkan pengambilan gambar, dan memastikan setiap adegan mencerminkan suasana lagu ‘Lihat Langkahku’ serta karakter kota Ponorogo. Saya bekerja sama dengan tim produksi, musisi, dan kru lokal untuk menciptakan pengalaman visual yang autentik dan sinematik, sekaligus mempromosikan destinasi wisata Ponorogo kepada penonton yang lebih luas.",
            kv: "NOAH <em>SIDE/B</em>", kvSub: "Eps. 9 — Bukit Kuik",
            chips: ["City Branding", "Music Video"]
          },
          {
            project: "Video Profile RingTarkam Part.3",
            role: "Creative Director",
            scope: "Creative Director, Script & Story Board",
            keterangan: "Sebagai Direktur Kreatif untuk video profil RingTarkam Part.3, saya merancang naskah dan storyboard untuk memperkenalkan para petarung dan semangat acara. Saya mengarahkan narasi visual, memilih momen-momen penting, dan memastikan video tersebut membangun antisipasi penonton menjelang pertarungan. Saya bekerja sama dengan tim produksi dan para petarung untuk menangkap karakter, motivasi, dan perjalanan mereka, lalu menyusunnya menjadi sebuah video profil yang kuat dan sinematik. Video ini menjadi bagian penting dari kampanye promosi RingTarkam Part.3 di berbagai platform digital.",
            kv: "Video <em>Profile</em>", kvSub: "RingTarkam Part.3",
            chips: ["Script", "Storyboard", "Cinematic"]
          },
          {
            project: "Video Pancasila “Anak Pancasila”",
            role: "Creative Director",
            scope: "Creative Director, Concept & Script, Content Strategy, Story Board, Supervision, Graphic Design",
            keterangan: "Project: Pancasila Night – Car Free Night Celebration. Sebagai Direktur Kreatif untuk video Anak Pancasila, saya merancang konsep naratif dan naskah yang menampilkan enam anak dari berbagai agama untuk mencerminkan persatuan dan keberagaman. Saya merancang alur cerita, mengarahkan dialog dan alur visual, serta membentuk nada sinematik dari karya tersebut. Selama proses produksi, saya membimbing para talent dan mengawasi tim kreatif untuk memastikan keselarasan narasi, visual, dan pesan budaya. Video finalnya menyajikan penggambaran yang hangat dan menyentuh tentang keberagaman Indonesia serta kebanggaan budaya Ponorogo.",
            kv: "Anak <em>Pancasila</em>", kvSub: "“Justru Karena Beda” — 1 Juni 2025",
            chips: ["Concept & Script", "Diversity", "Cinematic"]
          }
        ]},
        { type: "lists", items: [
          { h: "Napak Tilas Jendral Sudirman", li: ["Scout Event from Saka Wirakartika to Honor Heroes", "Art Director, Branding"] },
          { h: "Pengajian Akbar Gus Muwafiq", li: ["Religious studies in the village and mutual cooperation between the surrounding community", "Graphic Design, Branding"] },
          { h: "Spectareog Unesco", li: ["Thanksgiving performance for the inclusion of Reog in UNESCO (not funded, not performed)", "Graphic Design, Branding"] },
          { h: "Munajat Rakyat Ponorogo", li: ["Big campaign event — the community welcomes the leader of Ponorogo city", "Art Director, Branding"] },
          { h: "Nobar Timnas", li: ["Side event of RingTarkam in collaboration with RCTI — IDN vs CHN", "Graphic Design, Branding"] },
          { h: "Ngaji Bareng Gus Iqdam", li: ["Community thanksgiving event and Al-Quran recitations", "Graphic Design, Branding"] },
          { h: "Sholawat Kebangsaan", li: ["National prayer by the youth of Jalen village for Independence Day", "Graphic Design, Branding"] },
          { h: "Suran Agung PSHW", li: ["Annual event of Persaudaraan Setia Hati Winongo, Ponorogo", "Graphic Design, Branding"] }
        ]}
      ]
    },
    {
      id: "digital-marketing", no: "03",
      title: 'Digital <em>Marketing</em>',
      intro: "Campaign & Content Strategy RingTarkam — dari akun baru nol followers sampai jutaan penayangan, organik tanpa iklan berbayar.",
      blocks: [
        { type: "stats", platforms: [
          { name: "Instagram", sub: "RingTarkam — Before: akun baru, 0 followers (Mei 2025) → After: puncak Juli 2025", stats: [
            { num: "0 → 2.102", lbl: "Followers dalam 3 bulan" },
            { num: "2,2 jt+", lbl: "Total video views (Juli 2025)" },
            { num: "67.121", lbl: "Total engagement 3 bulan" }
          ]},
          { name: "TikTok", sub: "RingTarkam — Before: stagnan, followers negatif (Mei–Jun) → After: puncak Juli 2025", stats: [
            { num: "+8.074", lbl: "Followers baru di Juli saja" },
            { num: "25 jt+", lbl: "Video views" },
            { num: "593 rb", lbl: "Likes" },
            { num: "48 jt", lbl: "Total viewers (365 hari)" },
            { num: "30 jt", lbl: "Penonton baru" },
            { num: "94,5%", lbl: "Traffic dari Search" }
          ]},
          { name: "YouTube", sub: "RingTarkam — 1 Mei – 11 Nov 2025", stats: [
            { num: "212.800", lbl: "Total views" },
            { num: "7,9 rb", lbl: "Jam tonton" },
            { num: "+891", lbl: "Subscriber baru" },
            { num: "55,6 rb", lbl: "Livestream views" },
            { num: "118,4 rb", lbl: "Shorts views" }
          ]}
        ]},
        { type: "cards", items: [
          {
            project: "RingTarkam Part 3 — Social Media",
            client: "M. Gibran Cahyaning Pengeran",
            role: "Creative Officer, Digital Marketing, Social Media, Graphic Design",
            scope: "Instagram, TikTok, YouTube — konsep hingga publikasi, kalender konten, konten real-time, pasca-acara",
            keterangan: "Saya mengarahkan seluruh strategi konten dan visual untuk RingTarkam Part 3 di Instagram, TikTok, dan YouTube, mulai dari konsep hingga publikasi. Saya menyusun kalender konten, mengarahkan tim kreatif, dan memastikan setiap aset visual konsisten dengan identitas merek. Selama acara, saya memimpin pembuatan konten real-time, termasuk liputan langsung, highlight pertarungan, dan interaksi dengan penonton. Setelah acara, saya mengarahkan penyusunan konten pasca-acara untuk mempertahankan momentum dan keterlibatan audiens. Pendekatan ini menghasilkan pertumbuhan signifikan di semua platform, dengan jutaan tayangan dan ribuan interaksi, serta memperkuat posisi RingTarkam sebagai acara pertarungan yang diakui secara nasional.",
            kv: "Ring<em>Tarkam</em> Part 3", kvSub: "Year: 2025 — IG, TikTok, YouTube",
            chips: ["Content Strategy", "Real-time Content", "Jutaan Views"]
          },
          {
            project: "Ringkasan Dampak Keseluruhan",
            keterangan: "Melalui pendekatan konten kreatif yang konsisten dan data-driven, kampanye ini berhasil mengubah RingTarkam dari sebuah event lokal menjadi fenomena digital yang diperbincangkan secara luas. Peningkatan dramatis pada TikTok dan Instagram membuktikan bahwa narasi visual yang kuat, konten yang autentik, serta distribusi yang tepat sasaran dapat membangun komunitas dan meningkatkan jangkauan organik. Hasilnya tidak hanya terukur dari angka, tetapi juga dari bagaimana RingTarkam menjadi bagian dari identitas budaya Ponorogo. Konten terlaris: Fighter Highlights, Cinematic Profiles, Video Clippers.",
            kv: "Performance <em>Highlights</em>", kvSub: "Mei – November 2025",
            chips: ["Data-driven", "Organic Growth", "Viral Fight Week"]
          }
        ]}
      ]
    },
    {
      id: "logo-design", no: "04",
      title: 'Logo <em>Design</em>',
      intro: "Studi kasus perancangan logo: tantangan, pendekatan, langkah kunci, dan hasil.",
      blocks: [
        { type: "cards", items: [
          {
            project: "Ikeru Logo",
            client: "Perusahaan merchandise & souvenir",
            scope: "Step 1 – Dibangun pada kisi yang tepat untuk struktur dan proporsi, mengintegrasikan keseimbangan melingkar dan bentuk vertikal demi stabilitas visual. Step 2 – Bentuk lingkaran melambangkan kreativitas tanpa batas; bentuk vertikal melambangkan stabilitas dan pertumbuhan; warna merah melambangkan energi dan semangat. Step 3 – Palet #353535, #FF0000, #FFFFFF; huruf Gill Sans Semibold & Gill Sans Custom. Step 4 – Diterapkan di papan tanda, alat tulis, dan platform digital.",
            keterangan: "Tantangan: merancang logo yang mencerminkan kreativitas dan nilai perusahaan merchandise dan souvenir, dengan identitas yang modern, mudah dikenali, dan fleksibel untuk berbagai media. Approach: menggabungkan bentuk geometris yang tegas dengan elemen kreatif untuk menciptakan logo yang dinamis dan berkesan. Outcome: logo yang kuat dan mudah dikenali, memperkuat identitas merek Ikeru di berbagai platform dan media. Tagline: Make value with “creativity”.",
            kv: "<em>ikeru</em>", kvSub: "Make value with creativity",
            chips: ["Logo Grid", "Lockup", "Brand Identity"]
          }
        ]},
        { type: "palette", items: [
          { hex: "#353535", name: "Ikeru — Charcoal" },
          { hex: "#FF0000", name: "Ikeru — Red" },
          { hex: "#FFFFFF", name: "Ikeru — White" }
        ]},
        { type: "cards", items: [
          {
            project: "Tokopipa Logo",
            client: "Tokopipa.id — Distributor Pipa Air dan Aksesoris, Surabaya",
            scope: "Step 1 – Dibangun pada kisi yang tepat, mengintegrasikan pipa melengkung dan latar belakang melingkar untuk keseimbangan dan dinamika. Step 2 – Makna logo: 3 pipa melengkung melambangkan aliran dan konektivitas; background bulat melambangkan kesatuan dan kelengkapan; teks tokopipa.co.id menegaskan identitas digital perusahaan. Step 3 – Palet #164E87, #00A8DE, #FFFFFF; huruf Exo Black dan Futura Medium BT. Step 4 – Diterapkan pada alat tulis, papan tanda, dan platform digital.",
            keterangan: "Tantangan: merancang logo yang mencerminkan kekuatan dan keandalan perusahaan distributor pipa, dengan identitas yang profesional dan mudah dikenali. Approach: menggabungkan bentuk pipa melengkung dengan latar belakang melingkar untuk menciptakan logo yang dinamis dan stabil. Outcome: logo yang kuat dan profesional, memperkuat identitas merek Tokopipa di pasar distributor pipa.",
            kv: "<em>tokopipa</em>", kvSub: "tokopipa.co.id",
            chips: ["Logo Grid", "Stationery", "Brand Identity"]
          }
        ]},
        { type: "palette", items: [
          { hex: "#164E87", name: "Tokopipa — Deep Blue" },
          { hex: "#00A8DE", name: "Tokopipa — Sky Blue" },
          { hex: "#FFFFFF", name: "Tokopipa — White" }
        ]},
        { type: "cards", items: [
          {
            project: "FMC Logo — Famindo Medika Centre",
            client: "Mrs. Nia, Pekanbaru — perusahaan kesehatan & pelayanan masyarakat",
            scope: "Step 1 – Dibangun pada kisi yang tepat, mengintegrasikan huruf F, tanda plus, dan heksagon untuk keseimbangan visual. Step 2 – Makna logo: huruf F melambangkan Famindo; tanda + melambangkan kesehatan dan pelayanan; hexagon melambangkan stabilitas dan kepercayaan; putih melambangkan kebersihan; biru muda melambangkan ketenangan dan kepercayaan. Step 3 – Palet #207CC0, #2DA2DB, #5FC6D3; huruf Gill Sans. Step 4 – Diterapkan pada alat tulis, papan tanda, kendaraan, dan platform digital.",
            keterangan: "Tantangan: merancang logo yang mencerminkan kepercayaan, profesionalisme, dan pelayanan kesehatan, dengan identitas yang bersih dan mudah dikenali. Approach: menggabungkan huruf F dengan tanda plus dan bentuk heksagon untuk menciptakan logo yang modern dan bermakna. Outcome: logo yang bersih dan profesional, memperkuat identitas merek Famindo Medika Centre di bidang kesehatan.",
            kv: "<em>FMC</em>", kvSub: "Famindo Medika Centre",
            chips: ["Healthcare", "Hexagon Mark", "Ambulance Mockup"]
          }
        ]},
        { type: "palette", items: [
          { hex: "#207CC0", name: "FMC — Blue" },
          { hex: "#2DA2DB", name: "FMC — Light Blue" },
          { hex: "#5FC6D3", name: "FMC — Aqua" }
        ]},
        { type: "cards", items: [
          {
            project: "Vavorit Logo",
            client: "Dr. Hardy Reinanda",
            scope: "Step 1 – Dibangun pada kisi yang tepat, mengintegrasikan huruf V dan elemen bunga untuk keseimbangan visual. Step 2 – Makna logo: huruf V melambangkan Vavorit; bunga/lotus melambangkan kecantikan dan kemurnian; warna merah muda melambangkan keanggunan dan feminitas. Step 3 – Warna merah muda lembut; jenis huruf mengintegrasikan kemewahan dan kejelasan. Step 4 – Diterapkan pada kemasan, media, dan materi promosi.",
            keterangan: "Tantangan: merancang logo yang mencerminkan kemewahan, keanggunan, dan kepercayaan untuk merek kecantikan dan kesehatan, dengan identitas yang feminin dan premium. Approach: menggabungkan bentuk huruf V yang elegan dengan elemen bunga/lotus untuk menciptakan logo yang mewah dan berkesan. Outcome: logo yang elegan dan premium, memperkuat identitas merek Vavorit di pasar kecantikan dan kesehatan. Tagline: Your Verified Beauty & Health Partner.",
            kv: "<em>VAVORIT</em>", kvSub: "Your Verified Beauty & Health Partner",
            chips: ["Beauty & Health", "Brand Guidelines", "Packaging"]
          }
        ]}
      ]
    },
    {
      id: "social-media", no: "05",
      title: 'Social <em>Media</em>',
      intro: "Kolase karya media sosial — poster, feed, dan materi publikasi event (dari deck: halaman kolase Social Media Portfolio).",
      blocks: [
        { type: "cards", items: [
          {
            project: "Grebeg Suro Ponorogo 2024",
            keterangan: "Kolase poster Grebeg Suro 2024 – East Java: jadwal kegiatan, Adventure Offroad VI, Official Merchandise Volunteer, Lomba Supporter Terbaik Festival Nasional Reog Ponorogo XXIX, kategori tiket, map venue, dan jadwal penampilan FNRP XXIX & Reog Remaja XX.",
            kv: "Grebeg <em>Suro</em>", kvSub: "Ponorogo 2024 — East Java",
            chips: ["Poster Series", "FNRP XXIX"]
          },
          {
            project: "HUT Ponorogo 528 — Social Media",
            keterangan: "Kolase publikasi HUT Ponorogo 528: Sound of Ponorogo, Culture Fest Day 1–3 (26–28 Aug 2024), dan Parade Serenade Langit Tembaga (31 Aug 2024, 13.00 WIB).",
            kv: "528 <em>Ponorogo</em>", kvSub: "Sound of Ponorogo — Culture Fest",
            chips: ["Poster Series", "Culture Fest"]
          },
          {
            project: "RingTarkam Part 3 — Social Media",
            keterangan: "Kolase publikasi RingTarkam Part 3: countdown 17 hari lagi, opening ceremony 25 Juli 2025, kategori tiket (Normal Festival Rp55.000 – Super VIP Rp2.000.000), Hisar Mawan vs Chonlatee (WBC Asia Silver Bantamweight Title), Satria vs Kunans, Andika vs KK Sam, layout venue, dan welcome sponsorship MNC Channels.",
            kv: "Ring<em>Tarkam</em>", kvSub: "Part 3 — Juli 2025",
            chips: ["Poster Series", "Ticketing Info"]
          },
          {
            project: "Ponorogo Music Fest",
            keterangan: "Kolase @ponorogomusicfest25: official T-shirt Rp90.000, Open Tenant, Presale 2 Rp50.000, VVIP Rp250.000, dan Festival Band Lokal.",
            kv: "Music <em>Fest</em>", kvSub: "Ponorogo Music Fest",
            chips: ["Poster Series", "Merch"]
          },
          {
            project: "Pasaran — Social Media",
            keterangan: "Kolase @lochomotivponorogo untuk Pasaran Pesona Bazar Ramadhan Ponorogo (Gedung Melati, 7–26 Maret 2025): countdown, Bazar & Pesta Kuliner Ramadhan, Live Music Chord Band, Lomba Mewarnai, Lomba MTQ, Traditional Dance Niken Candini, Lomba Konten Pasaran, UKM Camp.",
            kv: "<em>Pasaran</em>", kvSub: "Pesona Bazar Ramadhan 2025",
            chips: ["Poster Series", "Ramadhan"]
          },
          {
            project: "Pancasila Night — Social Media",
            keterangan: "Kolase Pancasila Night: “Merayakan Keberagaman, Menguatkan Persatuan”, Kirab Hasil Bumi — Harmoni 21 Kecamatan (31 Mei 2025), dan Gelar Budaya Nusantara (Jl. Urip Sumoharjo, Ponorogo).",
            kv: "Pancasila <em>Night</em>", kvSub: "31 Mei 2025",
            chips: ["Poster Series", "Kirab Budaya"]
          },
          {
            project: "Glow Night Run — Social Media",
            keterangan: "Kolase Glow Night Run Vol.2: Fun Run 5K, Batch 1 (17 May–27 June 2025), doorprize, sponsor Kahf & Gelarin, Promo Bestie 2 Racepack Rp180.000, Guest Stars Oucie x DJ Muhreim, dan official jersey.",
            kv: "Glow Night <em>Run</em>", kvSub: "Vol.2 — 2025",
            chips: ["Poster Series", "Fun Run"]
          },
          {
            project: "Liga Sepak Bola Pelajar Ponorogo",
            keterangan: "Kolase Ponorogo Students League 2025 (Stadion Batoro Katong, 11 Oktober–16 November 2025): jadwal, klasemen sementara, kontingen peserta, technical meeting, undian mingguan, dan tiket Rp10.000.",
            kv: "Students <em>League</em>", kvSub: "Ponorogo 2025",
            chips: ["Poster Series", "Sports"]
          },
          {
            project: "Pemuda Kreatif Fest",
            keterangan: "Kolase @pemudakreatif_id: Kreatif Fest (1 Maret 2024, Gedung Kesenian Ponorogo), Presale 1 Rp35.000, pengumuman hasil seleksi calon volunteer, dan konten Ramadhan.",
            kv: "Pemuda <em>Kreatif</em>", kvSub: "Kreatif Fest 2024",
            chips: ["Poster Series", "Community"]
          },
          {
            project: "Cross Community / Commitment",
            keterangan: "Kolase komunitas: Silaturasa “Kumpul Bareng Sambut Wulan Poso”, 80s Jamming Session Commitment Star, Modern & Traditional Music, Nyanting Bareng, dan Local Hero Media Gathering Ponorogo (Jan–Feb 2025).",
            kv: "Cross <em>Community</em>", kvSub: "Silaturasa — 2025",
            chips: ["Poster Series", "Community"]
          },
          {
            project: "Poster Hari Besar (LKPM)",
            keterangan: "Kolase poster biru hari besar nasional & keagamaan: Kenaikan Isa Almasih, Kebangkitan Nasional, Hari Buruh 2025, “Tak Kenal Maka Tak Sayang”.",
            kv: "Hari <em>Besar</em>", kvSub: "Poster Series 2025",
            chips: ["Poster Series", "Commemorative"]
          }
        ]}
      ]
    },
    {
      id: "printing", no: "06",
      title: 'Printing &amp; <em>Production</em>',
      intro: "Dari workflow file sampai booth, merchandise, dan packaging.",
      blocks: [
        { type: "steps", heading: "Printing Workflow & Production File Setup", items: [
          { t: "Brief", d: "Gather client requirements — objectives, format, size, color scheme, and production goals before starting design." },
          { t: "Design Development", d: "Create and refine visual concept until final layout ready for print production." },
          { t: "Proof & Review", d: "Check color accuracy, layout alignment, content details with client for approval." },
          { t: "File Packaging", d: "Prepare final files in print-ready standards (CMYK, bleed, outlined fonts, linked images) and organize them properly." },
          { t: "Pre-Press & Printing", d: "Adjust layout to paper size, set trim and finishing marks, then proceed with printing based on specifications." },
          { t: "Quality Check & Delivery", d: "Inspect print quality, ensure precision in color and cut, deliver final product to client." }
        ]},
        { type: "lists", items: [
          { h: "Event Booth & Exhibition Design", li: ["Event Booth RingTarkam — Exhibition Booth for RingTarkam Event", "Event Booth Grebeg Suro — Exhibition Booth for Grebeg Suro Event", "Press Conference RingTarkam — Press Conference for RingTarkam Event", "Event Booth UMKM — Exhibition Booth for UMKM Event", "Visuals for Event — Media Walls & Visuals for Event", "Gedung Melati Exhibition — Exhibition Design for Gedung Melati", "Outdoor Event RingTarkam — Outdoor Event Design for RingTarkam Event", "Printing — Printing Materials for RingTarkam Event"] },
          { h: "Merchandise & Apparel Printing Design", li: ["Jersey Glow Night Run 2 — Jersey Official Event Glow Night Run Ponorogo Vol.2", "T-Shirt Ponorogo Music Fest — Official Ponorogo Music Festival, Rp90.000", "RingTarkam Event Printing — Car Branding, Ticket Event & Certificate", "Arrisalah Merch 39th — Collab with Anshor Store", "T-Shirt Grebeg Suro — Official Volunteer Grebeg Suro Ponorogo 2024", "Hang Tag Gift Box — Hang Tag Hampers Gift Box Atum Event", "Jersey Design — Jersey Design for Permadz FC", "PDH Jalen Media Design — PDH Design for Work"] },
          { h: "Packaging Design & Mockup", li: ["Implementation Logo Business — Mockup for Design Logo PT. Famindo Inti Medika", "Invitation Pancasila Night Event — Invitation Event Design Pancasila Night Ponorogo 2025", "MTQ Logo Set Bundling — MTQ Logo Set for Contest", "Robaku Packaging Design — Mockup Box Design Roti Bakar Kukus (Robaku)", "T-Shirt Grebeg Suro — Official Volunteer Grebeg Suro Ponorogo 2024", "Ambulance Mockup FMC — Mockup Design for Ambulance Famindo Medika Centre", "Nura Herb Powder Packaging — Packaging Design for Nura Herb", "Nura Herb Liquid Packaging — Packaging Design for Nura Herb"] }
        ]}
      ]
    },
    {
      id: "web3", no: "07",
      title: 'Web3 <em>Visual Design</em>',
      intro: "Visual untuk komunitas & event Web3 Indonesia — feed design, credential deck, dan stiker Telegram.",
      blocks: [
        { type: "cards", items: [
          {
            project: "Credential CryptosiastDAO",
            client: "CryptosiastDAO (Mr. YuneptoDjiu)",
            scope: "Step 1 – Mengumpulkan data komunitas, pencapaian, dan kemitraan. Step 2 – Menyusun struktur deck: Introduction, Market Validation, Adoption Strategy, Competition, Partnership, AMA, Rate Card. Step 3 – Merancang visual deck yang profesional dengan identitas Cryptosiast yang kuat. Step 4 – Menyajikan deck kepada calon partner dan sponsor.",
            keterangan: "Challenge: membangun kredibilitas komunitas crypto Indonesia di tengah pasar yang penuh ketidakpastian, dengan menunjukkan track record, komunitas yang aktif, dan kemitraan yang kuat kepada calon partner dan sponsor. Approach: menyusun credential deck yang komprehensif dengan data komunitas, pencapaian, dan rencana strategis yang jelas, didukung visual yang profesional dan meyakinkan. Outcome: deck kredensial yang berhasil membangun kepercayaan partner dan sponsor, memperkuat posisi Cryptosiast sebagai komunitas crypto terkemuka di Indonesia — “We Are Born To Be Whale”.",
            kv: "Cryptosiast <em>DAO</em>", kvSub: "Feed Post Instagram, Twitter, Telegram & Thumbnail YouTube",
            chips: ["Credential Deck", "Community", "Web3"]
          },
          {
            project: "Mulung Fest 2024",
            keterangan: "Kolase poster Mulung Fest (@MULUNGFEST, mulungfest.xyz) — Hublife Mall Jakarta, 7 & 8 December 2024: DeFi Revolution, How to Entry Web3 Career Industry, Intellectual Property in Crypto Industry, The Future Path of Indonesia's Crypto Industry in 2025, The Future Unleashed: Blockchain Meets AI, Building Web3 Developers.",
            kv: "Mulung <em>Fest</em>", kvSub: "Hublife Mall Jakarta — 7 & 8 Dec 2024",
            chips: ["Event Poster", "Web3 Conference"]
          },
          {
            project: "CryptoSRoom",
            keterangan: "Kolase konten edukasi CryptoSRoom: “Apa Itu CryptoSRoom?”, perbedaan Web 1.0/2.0/3.0, apa itu NFT, cara kerja NFT — dengan tagline #TingkatkanPengetahuanmu #JemputCuanmu.",
            kv: "Crypto<em>SRoom</em>", kvSub: "Learn Web3 — Education Content",
            chips: ["Education Content", "Instagram Feed"]
          },
          {
            project: "CoinFonesia",
            keterangan: "Kolase thumbnail & feed berita crypto CoinFonesia: Visa dompet kripto, Elon Musk & Doge Coin, Bappebti & regulasi aset crypto, Binance, NFT Lord of The Rings, Polkadot, Samsung blockchain, hingga Jakarta Fashion Week di metaverse.",
            kv: "Coin<em>Fonesia</em>", kvSub: "Crypto News Feed & Thumbnails",
            chips: ["News Feed", "Thumbnails"]
          },
          {
            project: "Telegram Sticker — FreshGemsPlay",
            client: "Fresh Nianggolan",
            role: "Sticker Telegram Creator, Graphic Design",
            scope: "Year: 2023 — Custom Telegram Sticker Pack",
            keterangan: "This project showcases a custom Telegram Sticker Pack created for FreshGemsPlay, a meme-coin and crypto community channel. The stickers were designed to boost engagement, strengthen branding, and create a fun, recognizable visual identity inside the Telegram group. Each sticker features bold colors, playful graphics, and clear messaging tailored to crypto culture — seperti “Pamp My Bag Sir” dan “BUY NOW CRY LATER”.",
            kv: "Fresh<em>Gems</em> Play", kvSub: "Telegram Sticker Pack — 2023",
            chips: ["Sticker Pack", "Meme Coin"]
          },
          {
            project: "Telegram Sticker — Spooky Boo",
            client: "Anonymous",
            role: "Sticker Telegram Creator, Graphic Design",
            scope: "Year: 2023 — Custom Telegram Sticker Pack",
            keterangan: "This project showcases a custom Telegram Sticker Pack created for Spooky Boo, a meme-coin project with a playful ghost theme. The stickers were designed to boost engagement, strengthen branding, and create a fun, recognizable visual identity inside the Telegram group — “NEW ATH COMING”, “100X SOON”, “TO THE MOON”, “PUMP IT!!”, “LFG”.",
            kv: "Spooky <em>Boo</em>", kvSub: "Telegram Sticker Pack — 2023",
            chips: ["Sticker Pack", "Meme Coin"]
          },
          {
            project: "Telegram Sticker — KunciCoin",
            client: "Adi Baskoro",
            role: "Sticker Telegram Creator, Graphic Design",
            scope: "Year: 2023 — Custom Telegram Sticker Pack",
            keterangan: "A custom Telegram Sticker Pack created for Kunci Coin, a fast-growing blockchain project known as a “Solana Killer.” Designed to boost community engagement and support their marketing push during a hype cycle, the stickers delivered strong visual identity and crypto-native messaging — “BUY THE DIP”, “BULLISH”, “HODL”, “DYOR”, “NO FUD”. The pack has been used over 20,000 times (20.3K usage, 1.52K installed), proving its effectiveness in driving activity and strengthening KunciCoin's presence on Telegram.",
            kv: "Kunci<em>Coin</em>", kvSub: "Telegram Sticker Pack — 20.3K usage",
            chips: ["Sticker Pack", "20K+ Usage"]
          }
        ]}
      ]
    },
    {
      id: "web-ai", no: "08",
      title: 'Web &amp; AI <em>Builder</em>',
      intro: "Website dan produk digital yang saya rancang dan bangun dengan bantuan AI — klik untuk mengunjungi langsung.",
      blocks: [
        { type: "cards", items: [
          {
            project: "Sistem Dapur MBG — SPPG Kitchen Operations App",
            role: "Designer & AI Web Builder",
            scope: "Product & UX Design, Staff Attendance, Payroll Recap, Portion Distribution Tracking, Kitchen Reports & Dashboard, AI-assisted Web Development",
            keterangan: "Sistem Dapur MBG adalah aplikasi operasional untuk dapur SPPG program Makan Bergizi Gratis. Absensi staf, rekap gaji, distribusi porsi, dan laporan dapur disatukan dalam satu alur kerja yang mudah dipakai setiap hari oleh staf, admin, dan kepala SPPG. Saya merancang alur, antarmuka, dan dasbornya, lalu membangun aplikasinya dengan bantuan AI supaya pekerjaan harian tim tercatat rapi dan bisa dipantau dari browser.",
            link: "https://mbg-ngraket.vercel.app", linkLabel: "mbg-ngraket.vercel.app",
            kv: "Sistem Dapur <em>MBG</em>", kvSub: "Operasional SPPG lebih tertata",
            chips: ["Web App", "Dashboard", "SPPG"]
          },
          {
            project: "DJIVA — Self-discovery & Personality Test Platform",
            role: "Designer & AI Web Builder",
            scope: "Brand Identity, UI/UX, Personality Test Flow (38 systems), Result & Self-profile Pages, AI-assisted Web Development",
            keterangan: "DJIVA adalah platform penemuan jati diri yang menggabungkan 38 sistem dalam satu tempat: tes psikometri berbasis riset dipadukan dengan kearifan lokal seperti weton, shio, zodiak, dan numerologi, lalu dirangkum menjadi satu profil diri. Saya merancang brand DJIVA dan tampilannya yang gelap dan futuristis, menyusun alur tes sampai halaman hasil, lalu membangunnya dengan bantuan AI. “Know Yourself Better Than Ever.”",
            link: "https://djiwa.web.id", linkLabel: "djiwa.web.id",
            kv: "<em>DJIVA</em>", kvSub: "38 sistem dalam satu profil diri",
            chips: ["Platform", "UI/UX", "38 Systems"]
          },
          {
            project: "Grebeg Suro 2026 — Volunteer Management System",
            role: "Designer & AI Web Builder",
            scope: "Website Design, Volunteer Registration, Volunteer Attendance System, Schedule & Assignment Management, AI-assisted Web Development, Operations Lead (100+ volunteers)",
            keterangan: "Sistem ini dibuat untuk Grebeg Suro Ponorogo 2026, pesta rakyat tahunan Kabupaten Ponorogo dalam menyambut 1 Suro. Situsnya menyajikan informasi acara, sejarah, dan jadwal, sekaligus menjadi pintu pendaftaran dan absensi relawan. Saya memegang konsep, desain, dan pembangunan berbantuan AI, lalu ikut memimpin operasionalnya di lapangan untuk mengelola pendaftaran, penugasan, dan kehadiran lebih dari 100 relawan selama rangkaian acara.",
            link: "https://grebegsuro.my.id", linkLabel: "grebegsuro.my.id",
            kv: "Grebeg Suro <em>2026</em>", kvSub: "FNRP Ke-XXXI — 100+ volunteers",
            chips: ["Website", "Volunteer System", "Event"]
          },
          {
            project: "Film Studio AI — AI Film Planning Tool",
            role: "Designer & AI Web Builder",
            scope: "Product Concept & UX Flow, UI Design (Beginner & Filmmaker modes), AI Script & Story Development, Asset Bible & Shot List Builder, AI Image & Video Generation Flow, AI-assisted Web Development (part of Bekal)",
            keterangan: "Film Studio AI (Studio Film AI Bekal) adalah alat perencanaan film berbasis AI di dalam platform Bekal. Pengguna bisa menyusun naskah, asset bible, dan shot list, lalu membuat gambar dan video dengan AI. Ada dua mode: untuk yang baru mulai belajar, dan untuk pembuat film dengan alur produksi lengkap. Saya merancang konsep produk, alur pengguna, dan antarmukanya, lalu membangunnya dengan bantuan AI. Salah satu proyek yang direncanakan di dalamnya adalah drama 10 episode “Dapur SPPG: Cinta di Balik Kompor”.",
            link: "https://pusatbanksoal.id/film-studio.html", linkLabel: "pusatbanksoal.id/film-studio.html",
            kv: "Film Studio <em>AI</em>", kvSub: "Part of Bekal",
            chips: ["AI Tool", "Film Planning"]
          },
          {
            project: "Bekal — Learning, Career & Business Platform",
            role: "Designer & AI Web Builder",
            scope: "Product Concept, UI/UX & Visual System, Feature Architecture (Learning, Career, Business), AI-assisted Web Development, Content & Platform Design",
            keterangan: "Bekal adalah platform belajar, karier, dan usaha serba ada dengan domain pusatbanksoal.id, gratis untuk semua pengguna. Isinya mulai dari bank soal dan tryout CAT (1.495+ soal terkurasi), ruang kerja skripsi, pencari kampus, prodi, dan beasiswa (1.161 prodi di 290 kampus), sampai alat praktis seperti PDF, QR code, dan pencatat keuangan. Saya mengerjakannya dari nol: merancang brand Bekal, menyusun struktur fitur dan antarmuka, lalu membangun situsnya dengan alur kerja berbantuan AI hingga rilis. Fokus desainnya adalah tampilan yang bersih, ramah pelajar, dan konsisten di seluruh fitur.",
            link: "https://pusatbanksoal.id", linkLabel: "pusatbanksoal.id",
            kv: "<em>Bekal</em>", kvSub: "Dari latihan ujian sampai mulai usaha",
            chips: ["Platform", "1.495+ Soal", "Gratis"]
          }
        ]}
      ]
    }
  ]
};

/* ---------------- Renderers ---------------- */

const $ = (sel) => document.querySelector(sel);

function metaRow(k, v) {
  return `<div class="meta-row"><span class="k">${k}</span><span class="v">${v}</span></div>`;
}

function renderCard(c) {
  let meta = "";
  if (c.project) meta += metaRow("Project", `<strong>${c.project}</strong>`);
  if (c.client)  meta += metaRow("Client", c.client);
  if (c.role)    meta += metaRow("Role", c.role);
  if (c.scope)   meta += metaRow("Scope", c.scope);
  if (c.keterangan) meta += metaRow("Keterangan", c.keterangan);
  const link = c.link ? `<a class="card-link" href="${c.link}" target="_blank" rel="noopener">${c.linkLabel || c.link} &#8599;</a>` : "";
  const chips = (c.chips || []).map(x => `<span>${x}</span>`).join("");
  return `
  <article class="card rv">
    <div class="card-meta"><h3>${c.project || ""}</h3>${meta}${link}</div>
    <div class="card-visual">
      <div class="kv">${c.kv || c.project || ""}</div>
      ${c.kvSub ? `<div class="kv-sub">${c.kvSub}</div>` : ""}
      ${chips ? `<div class="visual-chips">${chips}</div>` : ""}
    </div>
  </article>`;
}

function renderBlock(b) {
  if (b.type === "cards") {
    return `<div class="cards">${b.items.map(renderCard).join("")}</div>`;
  }
  if (b.type === "stats") {
    return `<div class="stats-grid">${b.platforms.map(p => `
      <div class="stat-platform rv">
        <h3>${p.name}</h3><p class="plat-sub">${p.sub}</p>
        ${p.stats.map(s => `<div class="stat"><div class="num">${s.num}</div><div class="lbl">${s.lbl}</div></div>`).join("")}
      </div>`).join("")}</div>`;
  }
  if (b.type === "steps") {
    return `${b.heading ? `<h3 class="section-title rv" style="font-size:30px;margin-top:10px">${b.heading}</h3>` : ""}
    <div class="steps">${b.items.map((s, i) => `
      <div class="step rv"><div class="no">${String(i + 1).padStart(2, "0")}</div><h4>${s.t}</h4><p>${s.d}</p></div>`).join("")}</div>`;
  }
  if (b.type === "palette") {
    return `<div class="palette">${b.items.map(c => `
      <div class="swatch rv"><div class="box" style="background:${c.hex}"></div><div class="hex">${c.hex}</div><div class="name">${c.name || ""}</div></div>`).join("")}</div>`;
  }
  if (b.type === "lists") {
    return `<div class="list-grid">${b.items.map(g => `
      <div class="list-box rv"><h4>${g.h}</h4><ul>${g.li.map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>`;
  }
  return "";
}

function renderSections() {
  $("#sectionsRoot").innerHTML = DATA.sections.map(s => `
    <div class="divider" id="${s.id}">
      <p class="eyebrow rv">${s.no} &mdash; Section</p>
      <h2 class="rv">${s.title}</h2>
      ${s.intro ? `<p class="rv">${s.intro}</p>` : ""}
    </div>
    <section class="section" style="padding-top:56px">
      ${s.blocks.map(renderBlock).join("")}
    </section>`).join("");
}

function renderAbout() {
  $("#aboutBio").innerHTML = DATA.about.map(p => `<p>${p}</p>`).join("");
  $("#aboutFacts").innerHTML = `<h3>Profil Singkat</h3>` +
    DATA.facts.map(f => `<div class="fact"><span>${f.k}</span><b>${f.v}</b></div>`).join("");
  $("#expertiseChips").innerHTML = DATA.expertise.map(x => `<span class="chip">${x}</span>`).join("");
}

function renderContact() {
  const p = DATA.profile;
  const chips = [
    { label: `Email — ${p.email}`, href: `mailto:${p.email}` },
    { label: `WhatsApp — ${p.whatsappDisplay}`, href: p.whatsappLink },
    { label: "My LinkedIn", href: p.linkedin },
    { label: `Instagram — ${p.instagramHandle}`, href: p.instagram }
  ];
  $("#contactChips").innerHTML = chips.map(c =>
    `<a class="chip" href="${c.href}" target="_blank" rel="noopener">${c.label}</a>`).join("");
}

/* ---------------- Behaviour ---------------- */

function initReveal() {
  const els = document.querySelectorAll(".rv");
  if (!("IntersectionObserver" in window)) {
    els.forEach(e => e.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
  els.forEach(e => io.observe(e));
  /* Safety: never leave content hidden if the observer stalls. */
  setTimeout(() => els.forEach(e => e.classList.add("in")), 2500);
}

function initNav() {
  const toggle = $("#navToggle"), links = $("#navLinks");
  toggle.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => links.classList.remove("open")));
}

renderAbout();
renderSections();
renderContact();
initReveal();
initNav();
