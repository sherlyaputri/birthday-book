export const COVER_THEMES = {
  obsidian: {
    id: 'obsidian',
    name: 'Obsidian & Gold',
    coverBg: 'linear-gradient(145deg, #16181d 0%, #0b0c0f 55%, #12141a 100%)',
    spineBg: 'linear-gradient(90deg, #07080a 0%, #1d2028 45%, #0b0c0f 100%)',
    foil: '#d4af37',
    foilSoft: 'rgba(212, 175, 55, 0.28)',
    foilGlow: 'rgba(212, 175, 55, 0.45)',
    sealBg: 'radial-gradient(circle at 35% 30%, #9b2c2c, #5c1414 70%, #3a0b0b 100%)',
    accentInk: '#8f6b24',
    ribbon: '#7c1d1d',
  },
  navy: {
    id: 'navy',
    name: 'Midnight Navy & Silver',
    coverBg: 'linear-gradient(145deg, #10192b 0%, #090e1a 55%, #121d33 100%)',
    spineBg: 'linear-gradient(90deg, #050810 0%, #1b2a47 45%, #090e1a 100%)',
    foil: '#cfd8e3',
    foilSoft: 'rgba(207, 216, 227, 0.28)',
    foilGlow: 'rgba(207, 216, 227, 0.4)',
    sealBg: 'radial-gradient(circle at 35% 30%, #3b5998, #1c2d52 70%, #0e182e 100%)',
    accentInk: '#3d567a',
    ribbon: '#1e3a5f',
  },
  espresso: {
    id: 'espresso',
    name: 'Espresso & Copper',
    coverBg: 'linear-gradient(145deg, #241914 0%, #140d0a 55%, #1f1510 100%)',
    spineBg: 'linear-gradient(90deg, #0c0705 0%, #33221a 45%, #140d0a 100%)',
    foil: '#d99b66',
    foilSoft: 'rgba(217, 155, 102, 0.28)',
    foilGlow: 'rgba(217, 155, 102, 0.45)',
    sealBg: 'radial-gradient(circle at 35% 30%, #a34828, #5c2210 70%, #381207 100%)',
    accentInk: '#8a4f25',
    ribbon: '#6e2c17',
  },
  forest: {
    id: 'forest',
    name: 'Forest Slate & Brass',
    coverBg: 'linear-gradient(145deg, #111e19 0%, #09110e 55%, #14241e 100%)',
    spineBg: 'linear-gradient(90deg, #050a08 0%, #1b3028 45%, #09110e 100%)',
    foil: '#cbb26a',
    foilSoft: 'rgba(203, 178, 106, 0.28)',
    foilGlow: 'rgba(203, 178, 106, 0.45)',
    sealBg: 'radial-gradient(circle at 35% 30%, #8c6d2f, #4d3a14 70%, #2e2109 100%)',
    accentInk: '#3b5c4a',
    ribbon: '#1f4232',
  },
};

export const DEFAULT_BOOK_DATA = {
  themeId: 'obsidian',
  recipientName: 'Ilham Zia Utama',
  monogram: 'IAM',
  age: 26,
  birthDate: '16 DEC',
  editionLabel: 'COLLECTOR EDITION · VOL. XXVI',
  cityCoordinates: '6°12′S 106°50′E · TANGERANG',
  senderName: 'Orang yang selalu bangga sama kamu',
  soundtrackTitle: 'Serta Mulia — Sal Priadi',
  soundtrackUrl: '',
  dedicationQuote:
    '“Untuk pria yang tetap tenang di tengah badai, tertawa di tengah  kekacauan, dan terus menjadi pribadi yang lebih baik setiap tahunnya.”',
  letterGreeting: 'Selamat ulang tahun, Ilham.',
  letterBody: [
    'Mungkin kamu tipe orang yang jarang minta dirayakan besar-besaran. Tapi hari ini, izinkan halaman-halaman kecil ini berhenti sejenak untuk mengarsipkan betapa berartinya perjalananmu sampai di titik ini.',
    'Terima kasih sudah bertahan melewati hari-hari yang berat tanpa banyak mengeluh, tetap tenang saat situasi lagi kacau, dan selalu punya ruang untuk bikin orang di sekitarmu merasa aman.',
    'Di usia yang baru ini, semoga langkahmu makin mantap dan di ringankan setiap prosesnya. Semoga rezekimu makin lapang, hal-hal yang kamu doakan diam-diam segera menemukan jalannya dengan cara paling lembut, dan kamu selalu punya alasan untuk tersenyum di penghujung hari.',
  ],
  letterSignOff: 'Always rooting for you,',
  milestones: [
    {
      year: 'CHAPTER 01 · ROOTS',
      title: 'The Quiet Foundation',
      detail: 'Dari awal yang sederhana sampai membentuk prinsip hidupmu hari ini—keras kepala dalam hal baik, dan selalu pegang janji tapi sedikit pelupa.',
    },
    {
      year: 'CHAPTER 02 · GRIT',
      title: 'Late Nights & Big Wins',
      detail: 'Semua lembur, kopi tengah malam, dan kerja keras yang sering nggak kelihatan orang lain. Kamu buktiin semuanya pelan-pelan.',
    },
    {
      year: 'CHAPTER 03 · TODAY',
      title: 'Entering Year 24',
      detail: 'Versi terbaikmu bukan soal sempurna, tapi soal kamu yang nggak pernah berhenti bertumbuh dan tetap rendah hati.',
    },
  ],
  photos: [
    {
      id: 'frame-1',
      filmCode: 'PORTRA 400 // 01A',
      date: 'URBAN FOREST · DAY OUT',
      caption: 'Dari balik dashboard mobil, selalu ada rute baru dan cerita seru tiap kali jalan bareng.',
      presetArt: 'night-drive',
      imageUrl: './photos/mobil.JPG',
    },
    {
      id: 'frame-2',
      filmCode: 'TRI-X 400 // 08B',
      date: 'LOUNGE · CHILL SPOT',
      caption: 'Minuman udah habis, camilan tinggal sisa, tapi obrolan kita tetap nggak ada habisnya.',
      presetArt: 'coffee',
      imageUrl: './photos/minum.JPG',
    },
    {
      id: 'frame-3',
      filmCode: 'CINESTILL // 14C',
      date: 'BEHIND THE WHEEL',
      caption: 'Driver paling sabar dan paling bisa diandalkan—terima kasih selalu bikin perjalanan terasa aman.',
      presetArt: 'horizon',
      imageUrl: './photos/berdua.JPG',
    },
    {
      id: 'frame-4',
      filmCode: 'HP5 PLUS // 24A',
      date: 'GAME BOY · MIRROR',
      caption: 'Player 1 & Player 2. Nggak perlu banyak gaya, cukup tawa dan momen sederhana kayak gini.',
      presetArt: 'summit',
      imageUrl: './photos/jagoan.jpg',
    },
  ],
  traits: [
    {
      number: '01',
      title: 'Steady Under Pressure',
      note: 'Saat keadaan mulai panik, kamu hampir selalu jadi orang pertama yang tetap tenang dan cari solusi.',
    },
    {
      number: '02',
      title: 'Dry Humor at 10 PM',
      note: 'Candaan recehmu di jam-jam rawan entah kenapa selalu berhasil bikin suasana berat jadi ringan lagi.',
    },
    {
      number: '03',
      title: 'Loyal to the Core',
      note: 'Kalau sudah peduli sama seseorang, kamu nggak cuma ngomong—kamu buktikan lewat tindakan nyata.',
    },
    {
      number: '04',
      title: 'Quiet Ambition',
      note: 'Kamu nggak banyak pamer proses, tapi hasilnya pelan-pelan selalu bikin orang di sekitar ikut respek.',
    },
  ],
  vouchers: [
    {
      id: 'pass-1',
      serial: 'PASS NO. 001',
      title: 'DINNER ON ME',
      desc: 'Bebas pilih restoran, steak, atau street food favoritmu. No budget debate tonight.',
      valid: 'VALID ANYTIME · 1X USE',
      claimed: false,
    },
    {
      id: 'pass-2',
      serial: 'PASS NO. 002',
      title: 'LATE NIGHT ESCAPE',
      desc: 'Road trip mendadak, kopi tengah malam, atau nonton film pilihanmu tanpa protes.',
      valid: 'VALID ANYTIME · 1X USE',
      claimed: false,
    },
    {
      id: 'pass-3',
      serial: 'PASS NO. 003',
      title: 'NO-QUESTIONS FAVOR',
      desc: 'Satu permintaan bebas kapan pun kamu lagi butuh bantuan atau cuma butuh ditemani.',
      valid: 'NO EXPIRATION DATE',
      claimed: false,
    },
  ],
  candleWishes: [
    'Semoga langkahmu selalu dimudahkan dan hatimu selalu tenang.',
    'Semoga sehat selalu, rezeki lapang, dan semua doa baikmu terjawab.',
    'Semoga di usia baru ini kamu selalu dikelilingi hal-hal yang bikin bahagia.',
  ],
  secretTitle: 'A Note for the Days Ahead',
  secretMessage:
    'Kalau suatu hari kamu lagi capek dan ngerasa semuanya berat, buka lagi halaman ini dan ingat satu hal: kamu nggak harus selalu kuat sendirian. Ada orang yang sangat bersyukur kamu lahir ke dunia ini, tepat seperti dirimu hari ini. Happy birthday, sayang.',
};

const STORAGE_KEY = 'nocturne_birthday_book_v2';

export function loadBookData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_BOOK_DATA;
    const parsed = JSON.parse(raw);
    const migratedTitle =
      parsed.soundtrackTitle === 'Midnight Drive (Lo-Fi Tape)'
        ? DEFAULT_BOOK_DATA.soundtrackTitle
        : parsed.soundtrackTitle;
    return {
      ...DEFAULT_BOOK_DATA,
      ...parsed,
      soundtrackTitle: migratedTitle || DEFAULT_BOOK_DATA.soundtrackTitle,
      candleWishes: parsed.candleWishes?.length
        ? parsed.candleWishes
        : DEFAULT_BOOK_DATA.candleWishes,
      milestones: parsed.milestones?.length ? parsed.milestones : DEFAULT_BOOK_DATA.milestones,
      photos: parsed.photos?.length ? parsed.photos : DEFAULT_BOOK_DATA.photos,
      traits: parsed.traits?.length ? parsed.traits : DEFAULT_BOOK_DATA.traits,
      vouchers: parsed.vouchers?.length ? parsed.vouchers : DEFAULT_BOOK_DATA.vouchers,
    };
  } catch {
    return DEFAULT_BOOK_DATA;
  }
}

export function saveBookData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.warn('Could not save book data to localStorage:', err);
  }
}

export function resetBookData() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return DEFAULT_BOOK_DATA;
}
