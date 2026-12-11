(function () {
  // === PENGATURAN: ubah di sini ===
  var CFG = {
    wa: "6289531671713",
    email: "legalora99@gmail.com",
    instagram: "", // isi link Instagram, contoh: https://instagram.com/akunanda
    facebook: ""   // isi link Facebook
  };

  var SVC = [
    ["NIB Perorangan", "Nomor Induk Berusaha untuk usaha yang dijalankan atas nama pribadi.", "KTP, NPWP (bila ada), nama dan alamat usaha, kegiatan usaha (KBLI), email dan nomor HP aktif."],
    ["NIB Badan Usaha", "Nomor Induk Berusaha untuk usaha berbentuk badan usaha seperti PT atau CV.", "Akta pendirian dan SK pengesahan/pendaftaran, NPWP badan, KTP pengurus, KBLI, alamat usaha."],
    ["PT Perorangan", "Badan hukum yang didirikan oleh satu orang untuk usaha mikro dan kecil.", "KTP dan NPWP pendiri, alamat usaha, KBLI, besaran modal. Harus memenuhi kriteria usaha mikro/kecil."],
    ["Pendirian CV", "Pendirian persekutuan komanditer dengan akta notaris.", "KTP dan NPWP para sekutu, nama CV, alamat, KBLI, modal usaha."],
    ["Pendirian PT", "Pendirian perseroan terbatas sebagai badan hukum.", "KTP dan NPWP pemegang saham dan pengurus, nama PT, alamat, KBLI, susunan modal."],
    ["PIRT", "Izin edar pangan olahan industri rumah tangga dari Dinas Kesehatan setempat.", "KTP, data produk dan bahan, alamat produksi, sertifikat penyuluhan keamanan pangan. Tidak semua jenis pangan dapat memakai PIRT."],
    ["Sertifikat Standar", "Pemenuhan standar kegiatan usaha untuk bidang usaha tertentu, sesuai tingkat risikonya.", "NIB, KBLI, dan dokumen yang berbeda-beda sesuai bidang usaha. Kami cek dulu kebutuhan Anda."],
    ["SBU", "Sertifikat Badan Usaha, umumnya untuk usaha jasa konstruksi.", "NIB, dokumen badan usaha, data penanggung jawab dan tenaga ahli, sesuai klasifikasi dan kualifikasi."],
    ["Konsultasi KBLI dan Legalitas Usaha", "Membantu memilih KBLI dan memahami izin yang dibutuhkan usaha Anda.", "Gambaran kegiatan usaha Anda."]
  ];

  var ART = [
    ["panduan-membuat-nib", "Panduan membuat NIB", "Langkah dasar mendaftar NIB lewat OSS.",
      ["NIB atau Nomor Induk Berusaha adalah identitas pelaku usaha yang diterbitkan melalui sistem OSS (Online Single Submission). NIB menjadi dasar untuk menjalankan kegiatan usaha secara resmi.",
       "Secara umum langkahnya: siapkan KTP dan NPWP, tentukan kegiatan usaha dan kode KBLI, buat akun OSS, isi data usaha dan alamat, lalu ikuti proses hingga NIB terbit. Isian yang kurang tepat bisa menghambat proses, jadi pastikan data sesuai dokumen.",
       "Jika Anda ragu memilih KBLI atau mengisi data, kami siap membantu lewat konsultasi."]],
    ["mengenal-kbli", "Mengenal KBLI", "Kode yang menentukan jenis usaha Anda.",
      ["KBLI adalah Klasifikasi Baku Lapangan Usaha Indonesia, berupa kode angka yang menggolongkan kegiatan usaha. Kode ini dipakai saat mendaftar NIB dan menentukan izin apa yang mungkin dibutuhkan.",
       "Pilih KBLI sesuai kegiatan usaha yang benar-benar dijalankan. KBLI yang tidak sesuai dapat membuat persyaratan perizinan menjadi berbeda dari yang Anda perlukan."]],
    ["perbedaan-pt-dan-cv", "Perbedaan PT dan CV", "Bentuk usaha mana yang cocok untuk Anda.",
      ["PT adalah badan hukum. Pada umumnya tanggung jawab pemegang saham terbatas pada modal yang disetorkan. CV adalah persekutuan; sekutu aktif umumnya ikut bertanggung jawab secara pribadi atas kewajiban usaha.",
       "Keduanya didirikan dengan akta notaris. PT memerlukan pengesahan dari instansi terkait, dan sering dipilih untuk usaha yang akan berkembang atau bekerja sama dengan perusahaan besar. Pilihan terbaik tergantung rencana usaha Anda."]],
    ["pt-perorangan", "PT Perorangan", "Badan hukum untuk usaha mikro dan kecil.",
      ["PT Perorangan adalah badan hukum yang dapat didirikan oleh satu orang untuk usaha mikro dan kecil. Pendiriannya dilakukan secara elektronik dengan surat pernyataan pendirian.",
       "Karena ada kriteria tertentu, tidak semua usaha dapat memakai bentuk ini. Konsultasikan dulu agar bentuk usaha sesuai dengan skala dan rencana Anda."]],
    ["informasi-oss", "Informasi OSS", "Sistem perizinan berusaha terintegrasi.",
      ["OSS (Online Single Submission) adalah sistem pemerintah untuk mengurus perizinan berusaha secara daring. Perizinan dikelompokkan menurut tingkat risiko kegiatan usaha.",
       "Untuk usaha berisiko rendah, NIB umumnya sudah menjadi dasar legalitas. Usaha dengan risiko lebih tinggi bisa memerlukan Sertifikat Standar atau izin tambahan. Ketentuan dapat berubah, sehingga selalu cek informasi terbaru atau tanyakan kepada kami."]],
    ["pajak-usaha-umkm", "Pajak usaha UMKM", "Pengertian dasar kewajiban pajak.",
      ["Memiliki NIB tidak berarti otomatis ada tagihan pajak tiap bulan. Kewajiban pajak bergantung pada status perpajakan dan omzet usaha Anda.",
       "Untuk UMKM, pemerintah menyediakan skema PPh final berdasarkan omzet dengan ketentuan dan batas tertentu. Aturan dan tarifnya bisa berubah, jadi pastikan Anda memeriksa ke Direktorat Jenderal Pajak atau konsultan pajak."]],
    ["persyaratan-pirt", "Persyaratan PIRT", "Gambaran umum izin pangan rumahan.",
      ["PIRT adalah izin untuk pangan olahan yang diproduksi di rumah tangga, diterbitkan oleh pemerintah daerah melalui Dinas Kesehatan kabupaten/kota.",
       "Umumnya pemohon perlu mengikuti penyuluhan keamanan pangan, menyiapkan data produk dan bahan, serta lokasi produksi yang memenuhi syarat. Tidak semua jenis pangan dapat memakai PIRT, jadi jenis produk perlu dicek dulu."]],
    ["sertifikat-standar-dan-sbu", "Sertifikat Standar dan SBU", "Dua dokumen yang sering dikira sama.",
      ["Sertifikat Standar adalah bukti bahwa usaha memenuhi standar tertentu, dan dibutuhkan untuk bidang usaha yang tingkat risikonya lebih tinggi.",
       "SBU (Sertifikat Badan Usaha) umumnya dipakai di bidang jasa konstruksi, dengan klasifikasi dan kualifikasi yang menyesuaikan kemampuan badan usaha. Persyaratan tiap usaha berbeda, silakan konsultasikan kebutuhan Anda."]]
  ];

  var FAQ = [
    ["Apa itu NIB?", "NIB (Nomor Induk Berusaha) adalah identitas pelaku usaha yang diterbitkan melalui sistem OSS. NIB menjadi dasar legalitas untuk menjalankan kegiatan usaha."],
    ["Apa perbedaan NIB perorangan dan badan usaha?", "NIB perorangan untuk usaha yang dijalankan atas nama pribadi. NIB badan usaha untuk usaha yang berbentuk badan usaha, misalnya PT atau CV, sehingga memerlukan dokumen pendirian badan usahanya."],
    ["Apakah membuat NIB dikenakan biaya pemerintah?", "Pendaftaran NIB melalui OSS pada umumnya tidak dipungut biaya oleh pemerintah. Biaya jasa Legalora adalah biaya pendampingan pengurusan. Untuk perizinan lain, biaya resmi bisa berbeda dan akan kami jelaskan saat konsultasi."],
    ["Apa saja persyaratan membuat NIB?", "Umumnya KTP, NPWP, data dan alamat usaha, kegiatan usaha (KBLI), serta email dan nomor HP aktif. Untuk badan usaha ditambah dokumen pendirian dan data pengurus."],
    ["Apakah setelah memiliki NIB harus membayar pajak setiap bulan?", "Tidak otomatis. Kewajiban pajak bergantung pada status perpajakan dan omzet usaha. Untuk memastikannya, tanyakan ke Direktorat Jenderal Pajak atau konsultan pajak."],
    ["Berapa lama proses pengurusan?", "Lama proses berbeda untuk tiap layanan dan kondisi dokumen, serta dipengaruhi instansi terkait. Karena itu kami tidak menjanjikan waktu pasti. Kami akan menginformasikan perkembangan selama proses berjalan."],
    ["Apakah Legalora membantu konsultasi KBLI?", "Ya. Kami membantu Anda memilih KBLI yang sesuai dengan kegiatan usaha dan menjelaskan izin yang mungkin diperlukan."]
  ];

  var DOCS = {
    privasi: ["Kebijakan Privasi", ["Halaman ini adalah draf awal dan perlu ditinjau oleh pemilik Legalora sebelum dipakai resmi.", "Legalora mengumpulkan data yang Anda berikan secara sukarela, seperti nama, nomor WhatsApp, dan dokumen persyaratan, hanya untuk keperluan konsultasi dan pengurusan layanan yang Anda minta.", "Data tidak dijual kepada pihak lain. Data dapat diteruskan kepada instansi terkait sebatas yang dibutuhkan untuk proses pengurusan. Anda dapat meminta penghapusan data dengan menghubungi " + CFG.email + "."]],
    syarat: ["Syarat dan Ketentuan", ["Halaman ini adalah draf awal dan perlu ditinjau oleh pemilik Legalora sebelum dipakai resmi.", "Informasi di website ini bersifat umum dan bukan nasihat hukum. Persyaratan dan proses perizinan dapat berbeda dan berubah sesuai ketentuan pemerintah.", "Legalora memberikan pendampingan pengurusan. Penerbitan dokumen perizinan tetap menjadi kewenangan instansi terkait, sehingga Legalora tidak dapat menjamin hasil atau waktu penerbitan. Pelanggan bertanggung jawab atas kebenaran data dan dokumen yang diberikan."]]
  };

  var $ = function (s) { return document.querySelector(s); };
  var wa = function (t) { return "https://wa.me/" + CFG.wa + "?text=" + encodeURIComponent(t); };
  var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  $("#svc").innerHTML = SVC.map(function (s) {
    return '<div class="row"><h3>' + esc(s[0]) + '</h3><div><p>' + esc(s[1]) + '</p><p class="req"><b>Persyaratan umum:</b> ' + esc(s[2]) + '</p></div><a class="btn btn-navy" data-wa="Halo Legalora, saya ingin konsultasi layanan ' + esc(s[0]) + '." href="#kontak">Konsultasi WhatsApp</a></div>';
  }).join("");
  $("#arts").innerHTML = ART.map(function (a) { return '<a href="#baca-' + a[0] + '"><b>' + esc(a[1]) + '</b><span>' + esc(a[2]) + '</span></a>'; }).join("");
  $("#faqs").innerHTML = FAQ.map(function (f) { return "<details><summary>" + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>"; }).join("");
  $("#sel").innerHTML = SVC.map(function (s) { return "<option>" + esc(s[0]) + "</option>"; }).join("");

  var ci = '<li>WhatsApp: +62 895-3167-1713</li><li>Email: <a href="mailto:' + CFG.email + '">' + CFG.email + "</a></li>";
  if (CFG.instagram) ci += '<li><a href="' + CFG.instagram + '" target="_blank" rel="noopener noreferrer">Instagram</a></li>';
  if (CFG.facebook) ci += '<li><a href="' + CFG.facebook + '" target="_blank" rel="noopener noreferrer">Facebook</a></li>';
  $("#cinfo").innerHTML = ci;
  $("#yr").textContent = new Date().getFullYear();

  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = wa(a.getAttribute("data-wa")); a.target = "_blank"; a.rel = "noopener noreferrer";
  });

  var nav = $("#nav"), burger = $("#burger");
  function menu(o) { nav.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); burger.setAttribute("aria-label", o ? "Tutup menu" : "Buka menu"); }
  burger.addEventListener("click", function () { menu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") menu(false); });

  $("#form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, nama = f.nama.value.trim();
    if (!nama) { $("#err").textContent = "Isi nama Anda dulu."; f.nama.focus(); return; }
    $("#err").textContent = "";
    var t = "Halo Legalora, saya " + nama + ". Saya ingin konsultasi: " + f.layanan.value + "." + (f.pesan.value.trim() ? "\n" + f.pesan.value.trim() : "");
    window.open(wa(t), "_blank", "noopener");
  });

  var home = $("#home"), reader = $("#reader"), base = document.title;
  function route() {
    var h = location.hash.replace("#", ""), t = null, key = h.replace("baca-", "");
    if (h.indexOf("baca-") === 0) {
      var a = ART.filter(function (x) { return x[0] === key; })[0];
      if (a) t = [a[1], a[3]]; else if (DOCS[key]) t = DOCS[key];
    }
    if (t) {
      $("#doc").innerHTML = "<h1>" + esc(t[0]) + "</h1>" + t[1].map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
      document.title = t[0] + " | LEGALORA";
      home.hidden = true; reader.hidden = false; window.scrollTo(0, 0);
    } else {
      var wasReader = !reader.hidden;
      reader.hidden = true; home.hidden = false; document.title = base;
      if (wasReader && h) { var el = document.getElementById(h); if (el) el.scrollIntoView(); }
    }
  }
  window.addEventListener("hashchange", route); route();

  $("#share").addEventListener("click", function () {
    var d = { title: document.title, url: location.href };
    if (navigator.share) { navigator.share(d).catch(function () {}); }
    else if (navigator.clipboard) { navigator.clipboard.writeText(d.url); $("#share").textContent = "Link tersalin"; }
  });
})();
