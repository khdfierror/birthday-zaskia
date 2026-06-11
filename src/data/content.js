import photoHero from '../../img/foto1.JPG?url'
import photoThree from '../../img/foto3.PNG?url'
import photoFour from '../../img/foto4.PNG?url'
import photoFive from '../../img/foto5.JPG?url'

export const siteContent = {
  shortName: 'Zaskia',
  birthday: {
    month: 6,
    day: 12,
  },
  hero: {
    eyebrow: 'Untuk Zaskia Alissa Putri ✨',
    title: 'Selamat Ulang Tahun, Zaskia Alissa Putri 💛',
    subtitle:
      'Semoga hari kamu dipenuhi tawa, hal-hal baik, dan banyak alasan untuk merasa bahagia dari pagi sampai malam nanti.',
    description:
      'Aku bikin halaman kecil ini khusus buat kamu. Isinya sederhana, tapi setiap bagian di dalamnya aku pilih dan aku tulis dengan tulus.',
    primaryCta: {
      label: 'Lihat galeri kita',
      href: '#gallery',
    },
    secondaryCta: {
      label: 'Baca suratnya',
      href: '#letter',
    },
    highlights: ['2 bulan yang terasa hangat', '3 foto pilihan', 'Satu ucapan spesial'],
  },
  intro: {
    eyebrow: 'Sedikit hadiah untuk kamu',
    title: 'Bukan sesuatu yang mewah, tapi aku harap ini bisa bikin kamu senyum.',
    description:
      'Mungkin kita memang baru berjalan dua bulanan, tapi kehadiran kamu udah bikin banyak hari terasa lebih hangat dan lebih menyenangkan. Karena itu, di ulang tahun kamu kali ini aku pengen kasih sesuatu yang sederhana, personal, dan bisa kamu buka kapan pun kamu mau.',
    cards: [
      {
        title: 'Masih belum lama',
        text: 'Waktunya memang belum panjang, tapi cukup buat bikin banyak momen kecil terasa lebih berkesan.',
      },
      {
        title: 'Dipilih yang terbaik',
        text: 'Aku nggak pakai terlalu banyak foto, biar yang tampil di sini benar-benar yang paling manis dan paling enak dilihat.',
      },
      {
        title: 'Satu halaman spesial',
        text: 'Supaya ulang tahun kamu tahun ini punya satu kejutan kecil yang personal dan bisa kamu simpan.',
      },
    ],
  },
  gallery: {
    eyebrow: 'Tiga foto pilihan',
    title: 'Aku pilih beberapa potret yang paling enak dilihat berulang-ulang.',
    description:
      'Nggak perlu banyak. Cukup beberapa foto yang paling mewakili kamu, lalu aku susun jadi satu bagian kecil yang manis di halaman ini.',
  },
  reasons: {
    eyebrow: 'Tentang kamu',
    title: 'Hal-hal kecil yang bikin aku suka sama kamu.',
    description:
      'Bukan hal yang ribet, justru hal-hal sederhana ini yang bikin kamu terasa hangat dan gampang ninggalin kesan baik.',
    items: [
      'Senyum kamu punya cara sendiri buat bikin suasana jadi lebih adem.',
      'Cara kamu cerita hal kecil itu selalu bikin aku betah dengerin.',
      'Kamu bisa bikin hari yang biasa aja jadi terasa lebih seru.',
      'Ada sisi hangat dari kamu yang bikin aku nyaman tanpa harus dijelasin panjang.',
      'Kamu cantik, tapi yang bikin aku makin suka justru cara kamu jadi diri sendiri.',
      'Walau belum lama, kamu udah ninggalin banyak momen yang rasanya sayang kalau dilupain.',
    ],
  },
  letter: {
    eyebrow: 'Surat kecil buat kamu',
    title: 'Untuk kamu, di hari yang spesial ini.',
    description:
      'Kalau nanti banyak ucapan datang dari berbagai arah, semoga surat kecil ini tetap punya tempat sendiri dan bisa bikin kamu merasa diperhatikan.',
    paragraphs: [
      'Selamat ulang tahun ya, Zaskia Alissa Putri. Di umur yang baru ini, aku cuma pengen kamu selalu dikelilingi hal-hal baik, dikasih kesehatan, dijaga langkahnya, dan dimudahkan semua yang lagi kamu usahain.',
      'Makasih ya, udah hadir di waktu yang mungkin belum lama, tapi cukup buat bikin hari-hari terasa beda. Kehadiran kamu tuh ringan, tapi ngena. Sederhana, tapi bikin nyaman.',
      'Semoga ulang tahun kamu kali ini penuh tawa, penuh perhatian dari orang-orang yang sayang sama kamu, dan penuh momen manis yang nanti kalau diinget lagi tetap bikin kamu senyum.',
      'Aku mungkin belum ngasih sesuatu yang mewah, tapi semoga halaman kecil ini cukup buat nunjukin kalau hari spesial kamu juga berarti buat aku. Selamat ulang tahun sekali lagi yaa 💛',
    ],
    wishes: ['Sehat selalu', 'Banyak alasan buat senyum', 'Semua doa baik pelan-pelan terkabul'],
    signature: '— dari seseorang yang senang banget bisa kenal kamu',
  },
  surprise: {
    eyebrow: 'Satu pesan terakhir',
    title: 'Kalau kamu udah sampai sini, berarti ini waktunya buka kejutan kecilnya.',
    description:
      'Cukup satu klik, lalu ada satu pesan penutup yang paling pengen aku sampaikan ke kamu hari ini.',
    buttonLabel: 'Buka pesan terakhir',
    modalTitle: 'Untuk Zaskia ✨',
    modalLines: [
      'Kalau ada satu hal yang pengen aku pastiin kamu tahu hari ini, itu adalah: aku senang bisa kenal kamu.',
      'Senang bisa dekat sama kamu, senang karena sekarang ada kamu di banyak bagian kecil hariku, dan senang karena ulang tahun kamu tahun ini aku bisa ikutan bikin sedikit hal spesial.',
      'Sekali lagi, selamat ulang tahun yaa. Semoga hari ini selembut warna favoritmu dan sehangat semua hal baik yang kamu kasih ke orang lain 💛',
    ],
    closeLabel: 'Peluk virtual dulu',
  },
  footer: {
    closing: 'Selamat ulang tahun sekali lagi, Zaskia 💛',
    note: 'Semoga hari ini berjalan pelan, hangat, dan dipenuhi banyak hal baik buat kamu.',
  },
}

export const photos = [
  {
    id: 1,
    src: photoHero,
    alt: 'Foto favorit Zaskia untuk hero section',
    caption: 'Foto yang rasanya paling pas buat jadi pembuka halaman ini.',
    fallbackTitle: 'Foto utama Zaskia',
  },
  {
    id: 2,
    src: photoThree,
    alt: 'Zaskia dengan senyum hangat',
    caption: 'Senyum hangat yang langsung bikin semuanya terasa lebih cerah.',
    fallbackTitle: 'Senyum hangat',
  },
  {
    id: 3,
    src: photoFour,
    alt: 'Foto candid Zaskia',
    caption: 'Satu foto yang sederhana, tapi justru terasa paling natural dan manis.',
    fallbackTitle: 'Candid favorit',
  },
  {
    id: 4,
    src: photoFive,
    alt: 'Potret manis Zaskia',
    caption: 'Potret penutup yang tenang, manis, dan enak buat diingat.',
    fallbackTitle: 'Potret manis',
  },
]
