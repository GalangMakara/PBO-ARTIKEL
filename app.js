  
document.addEventListener('DOMContentLoaded', () => {
  // Array of article objects to render
  const articles = [
    {
      id: 1,
      title: "Pasangan Bercerai Karena Anabul Bertengkar",
      coverImage: "images/anabul.jpg",
      detail:
        "Pasangan tersebut bercerai karena perselisihan yang terjadi antara anabul (anak berbulu/peliharaan mereka), yang menyebabkan ketegangan dan akhirnya perpisahan antara mereka."
    },
    {
      id: 2,
      title: "4 Siswa Lolos Menjadi Pengibar Bendera Kabupaten Ende",
      coverImage: "images/paskib.jpeg",
      detail:
        "Empat siswa terpilih lolos menjadi pengibar bendera pada upacara resmi di Kabupaten Ende, sebuah prestasi membanggakan yang menunjukkan dedikasi dan kerja keras mereka."
    },
    {
      id: 3,
      title: "Kasus Korupsi RSUD Kolaka Timur, KPK Tahan 3 Tersangka Baru",
      coverImage: "images/korupsi2.jpg",
      detail:
        "Ketiga tersangka tersebut adalah Yasin (YSN), ASN Badan Pendapatan Daerah Sulawesi Tenggara; Hendrik Permana (HP), ASN Kementerian Kesehatan; serta Aswin Griksa (AG), Direktur Utama PT Griksa Cipta."
    },
    {
      id: 4,
      title: "MTsN 1 Alor Juara III Syarhil Quran Tiga Bahasa tingkat Nasional",
      coverImage: "images/syahril.jpg",
      detail:
        "Alor (Kemenag) — Siswa Madrasah Tsanawiyah Negeri (MTsN) 1 Alor mengukir prestasi tingkat nasional. Ikut dalam Lomba Syarhil Quran Tiga Bahasa tingkat Nasional, utusan madrasah di Provinsi Nusa Tenggara Timur (NTT) ini meraih Juara III."
    },
    {
      id: 5,
      title: "Ibrahimovic Bawa MTs Alor Juara Turnamen Futsal Smaseph Cup II",
      coverImage: "images/mtsn.jpg",
      detail:
        "Adapun 9 tim berpartisipasi dalam lomba ini yakni UPTD SMPN 1 Kalabahi, UPTD SMPN 3 Kalabahi, UPTD SMPN 4 Kalabahi, SMPN Alaang, SMPN Mauta, SMP Kristen Gideon, SMP Kristen Aimoli, MTS Negeri Kalabahi, dan SMP Katolik St. Jibrael Kalabahi. Artikel ini telah tayang di Pos-Kupang.com dengan judul Cetak Hattrick, Ibrahimovic Bawa MTs Alor Juara Turnamen Futsal Smaseph Cup II"
    },
    {
      id: 6,
      title: "MAKN Ende Raih 50 Besar Nasional FLK 2025",
      coverImage: "images/ipulduka.jpg",
      detail:
        "Siswa Madrasah Aliyah Kejuruan Negeri (MAKN) Ende, Saiful Duka, berhasil menorehkan prestasi membanggakan di tingkat nasional. Ia terpilih sebagai salah satu dari 50 finalis terbaik dalam Festival Literasi Keagamaan Tahun 2025 pada cabang lomba video kreatif yang diselenggarakan oleh Pusat Penilaian Buku Agama, Lektur, dan Literasi Keagamaan Sekretariat Jenderal Kementerian Agama Republik Indonesia."
    }
  ];
  const articleList = document.getElementById('article-list');

  // Create article elements
  articles.forEach(article => {
    const articleCard = document.createElement('div');
    articleCard.className = 'cursor-pointer bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300';
    
    // Article cover and title container
    const coverContainer = document.createElement('div');
    coverContainer.className = 'relative';

    const coverImg = document.createElement('img');
    coverImg.src = article.coverImage;
    coverImg.alt = article.title;
    coverImg.className = 'w-full h-48 object-cover';

    const titleOverlay = document.createElement('div');
    titleOverlay.className = 'absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-transparent to-transparent px-4 py-2';

    const titleText = document.createElement('h3');
    titleText.className = 'text-white text-lg font-semibold';
    titleText.textContent = article.title;

    titleOverlay.appendChild(titleText);
    coverContainer.appendChild(coverImg);
    coverContainer.appendChild(titleOverlay);

    articleCard.appendChild(coverContainer);

    // Article detail container, initially hidden
    const detailDiv = document.createElement('div');
    detailDiv.className = 'p-4 text-slate-700 text-sm hidden';
    detailDiv.textContent = article.detail;

    articleCard.appendChild(detailDiv);

    // Toggle detail display on click
    articleCard.addEventListener('click', () => {
      const isHidden = detailDiv.classList.contains('hidden');
      if (isHidden) {
        detailDiv.classList.remove('hidden');
      } else {
        detailDiv.classList.add('hidden');
      }
    });

    articleList.appendChild(articleCard);
  });
});
