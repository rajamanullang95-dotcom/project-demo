export const BRAND = "MyKing - Coorporation";
export const TAGLINE = "Mobile Legends School";

export const NAV = [
  { href: "#about", label: "Tentang" },
  { href: "#programs", label: "Program" },
  { href: "#roadmap", label: "Jalur Juara" },
  { href: "#coaches", label: "Mentor" },
  { href: "#stories", label: "Kisah Alumni" },
  { href: "#join", label: "Daftar" },
];

export const STATS = [
  { value: 12400, suffix: "+", label: "Siswa Terlatih" },
  { value: 86, suffix: "%", label: "Naik Rank ke Mythic" },
  { value: 340, suffix: "+", label: "Turnamen Dimenangkan" },
  { value: 38, suffix: "", label: "Kabupaten di Papua" },
];

export const PROGRAMS = [
  {
    id: "minsitthar",
    hero: "Minsitthar",
    role: "Fighter / Support",
    title: "Kelas Minsitthar: Raja Pertahanan",
    tagline: "Kuasai garis depan, kontrol area, dan tahan serangan tim lawan.",
    accent: "#f5c451",
    glow: "rgba(245,196,81,.55)",
    modules: [
      "Fundamental skill & combo Minsitthar",
      "Positioning dan zoning di team fight",
      "Build adaptif untuk setiap matchup",
      "Rotasi objektif: Turtle, Lord, tower",
    ],
    level: "Pemula - Epic",
  },
  {
    id: "silvanna",
    hero: "Silvanna",
    role: "Fighter / Mage",
    title: "Kelas Silvanna: Ksatria Cahaya",
    tagline: "Eksekusi duel presisi, burst damage, dan kontrol lawan.",
    accent: "#8fd3ff",
    glow: "rgba(143,211,255,.55)",
    modules: [
      "Mekanik Lancing Strike & Cage of Light",
      "Trading, kiting, dan duel 1v1",
      "Timing ultimate untuk penutup pertarungan",
      "Emblem, spell, dan build meta terbaru",
    ],
    level: "Epic - Legend",
  },
  {
    id: "duo",
    hero: "Duo Synergy",
    role: "Tim / Strategi",
    title: "Duo Synergy: Minsitthar x Silvanna",
    tagline: "Gabungkan dua pilar tim menjadi satu kombinasi mematikan.",
    accent: "#c58bff",
    glow: "rgba(197,139,255,.55)",
    modules: [
      "Draft pick dan counter-pick",
      "Komunikasi ping dan call tim",
      "Pola gank dua jalur",
      "Review replay bersama mentor",
    ],
    level: "Legend - Mythic Glory",
  },
];

export const ROADMAP = [
  { step: "01", title: "Basic Camp", text: "Mengenal peta, role, dan mekanik dasar kedua hero.", tag: "Warrior" },
  { step: "02", title: "Hero Mastery", text: "Pendalaman Minsitthar dan Silvanna dengan latihan drill harian.", tag: "Elite" },
  { step: "03", title: "Team Arena", text: "Scrim mingguan dan analisis replay bersama mentor.", tag: "Master" },
  { step: "04", title: "Rank Push", text: "Sprint rank terbimbing menuju Mythic dan Mythical Glory.", tag: "Grandmaster" },
  { step: "05", title: "Top Global Papua", text: "Seleksi turnamen dan jalur karier esports profesional.", tag: "Mythical Immortal" },
];

export const COACHES = [
  { name: "Coach Yohan", title: "Head Coach, Minsitthar Specialist", quote: "Garis depan menang karena disiplin, bukan nekat.", color: "#f5c451" },
  { name: "Coach Wene", title: "Silvanna Duelist Mentor", quote: "Satu detik timing bisa mengubah seluruh pertandingan.", color: "#8fd3ff" },
  { name: "Coach Ruben", title: "Strategi & Analis Replay", quote: "Setiap kekalahan adalah data untuk menang berikutnya.", color: "#c58bff" },
];

export const STORIES = [
  { name: "Kevin M.", city: "Jayapura", text: "Dalam tiga bulan saya naik dari Epic ke Mythic. Kelas Minsitthar mengubah cara saya membaca team fight." },
  { name: "Selfi T.", city: "Merauke", text: "Duel Silvanna jadi senjata utama tim kami. Sekarang kami juara turnamen kabupaten." },
  { name: "Arnold K.", city: "Timika", text: "Mentornya sabar dan detail. Replay review bikin kebiasaan buruk saya kelihatan jelas." },
];
