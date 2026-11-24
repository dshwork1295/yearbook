export const BOOK = {
  title: 'Our Little Memories',
  school: 'TK Pelita Ceria',
  year: '2025 / 2026',
  subtitle: 'Small Steps, Big Dreams',
};
export type PageKind =
  | 'cover'
  | 'welcome'
  | 'contents'
  | 'principal'
  | 'teachers'
  | 'class'
  | 'friends'
  | 'profiles'
  | 'activities'
  | 'video'
  | 'questions'
  | 'graduation'
  | 'farewell'
  | 'back';
export interface YearbookPage {
  id: number;
  kind: PageKind;
  title: string;
  eyebrow: string;
  theme: string;
  asset?: string;
  group?: number;
}
export const pages: YearbookPage[] = [
  {
    id: 1,
    kind: 'cover',
    title: 'Our Little Memories',
    eyebrow: 'Small Steps, Big Dreams',
    theme: 'cream',
  },
  {
    id: 2,
    kind: 'welcome',
    title: 'Once upon a little adventure…',
    eyebrow: 'A NOTE TO OUR LITTLE ONES',
    theme: 'cream',
  },
  {
    id: 3,
    kind: 'contents',
    title: 'A pocketful of memories',
    eyebrow: 'INSIDE OUR STORY',
    theme: 'sage',
  },
  {
    id: 4,
    kind: 'principal',
    title: 'Little steps.\nWonderful beginnings.',
    eyebrow: 'A MESSAGE FROM OUR PRINCIPAL',
    theme: 'cream',
  },
  {
    id: 5,
    kind: 'teachers',
    title: 'The hands that helped us grow',
    eyebrow: 'WITH LOVE, YOUR TEACHERS',
    theme: 'peach',
  },
  {
    id: 6,
    kind: 'class',
    title: 'Together is our favorite place',
    eyebrow: 'MEET KELAS B · BINTANG',
    theme: 'blue',
    asset: 'scene-0',
  },
  {
    id: 7,
    kind: 'friends',
    title: 'Our little constellation',
    eyebrow: 'EIGHT FRIENDS. ENDLESS STORIES.',
    theme: 'cream',
  },
  {
    id: 8,
    kind: 'profiles',
    title: 'Small people, big dreams',
    eyebrow: 'MEET OUR LITTLE DREAMERS',
    theme: 'cream',
    group: 0,
  },
  {
    id: 9,
    kind: 'profiles',
    title: 'A little bit of sunshine',
    eyebrow: 'MEET OUR LITTLE DREAMERS',
    theme: 'lavender',
    group: 1,
  },
  {
    id: 10,
    kind: 'profiles',
    title: 'Wonder in every little thing',
    eyebrow: 'MEET OUR LITTLE DREAMERS',
    theme: 'sage',
    group: 2,
  },
  {
    id: 11,
    kind: 'profiles',
    title: 'Made of magic & kindness',
    eyebrow: 'MEET OUR LITTLE DREAMERS',
    theme: 'cream',
    group: 3,
  },
  {
    id: 12,
    kind: 'activities',
    title: 'The days we made colorful',
    eyebrow: 'LITTLE MOMENTS, BIG JOY',
    theme: 'peach',
    group: 0,
  },
  {
    id: 13,
    kind: 'activities',
    title: 'Out into the wonderful world',
    eyebrow: 'LEARNING BEYOND THE CLASSROOM',
    theme: 'cream',
    group: 1,
  },
  {
    id: 14,
    kind: 'video',
    title: 'Press play on a happy day',
    eyebrow: 'MEMORIES IN MOTION',
    theme: 'sage',
    asset: 'scene-1',
    group: 0,
  },
  {
    id: 15,
    kind: 'video',
    title: 'One more little adventure',
    eyebrow: 'OUR YEAR, TOGETHER',
    theme: 'blue',
    asset: 'scene-6',
    group: 1,
  },
  {
    id: 16,
    kind: 'questions',
    title: 'Tell us your little story',
    eyebrow: 'A TIME CAPSULE OF YOU',
    theme: 'cream',
    group: 0,
  },
  {
    id: 17,
    kind: 'questions',
    title: 'A wish for tomorrow',
    eyebrow: 'WORDS TO KEEP FOREVER',
    theme: 'peach',
    group: 1,
  },
  {
    id: 18,
    kind: 'graduation',
    title: 'Oh, the places you’ll grow!',
    eyebrow: 'HAPPY GRADUATION · CLASS OF 2026',
    theme: 'sage',
    asset: 'scene-6',
  },
  {
    id: 19,
    kind: 'farewell',
    title: 'See You on Your Next Adventure!',
    eyebrow: 'THIS IS ONLY THE BEGINNING',
    theme: 'cream',
  },
  {
    id: 20,
    kind: 'back',
    title: 'Every little ending is a beautiful beginning.',
    eyebrow: 'TK PELITA CERIA',
    theme: 'sage',
  },
];
export const students = [
  {
    name: 'Arka Pratama',
    nickname: 'Arka',
    food: 'Nasi goreng',
    color: 'Biru langit',
    hobby: 'Membangun balok',
    dream: 'Astronaut',
    memory: 'Membuat roket dari kardus bersama teman.',
    quote: 'Aku mau menyapa bulan!',
  },
  {
    name: 'Nara Kirana',
    nickname: 'Nara',
    food: 'Pancake pisang',
    color: 'Kuning',
    hobby: 'Melukis',
    dream: 'Pelukis',
    memory: 'Melukis pelangi raksasa di kelas.',
    quote: 'Semua warna itu indah.',
  },
  {
    name: 'Bima Aditya',
    nickname: 'Bima',
    food: 'Bakso',
    color: 'Hijau',
    hobby: 'Bermain bola',
    dream: 'Dokter hewan',
    memory: 'Memberi makan kelinci saat karya wisata.',
    quote: 'Hewan juga butuh teman.',
  },
  {
    name: 'Luna Maharani',
    nickname: 'Luna',
    food: 'Stroberi',
    color: 'Ungu',
    hobby: 'Menari',
    dream: 'Penari',
    memory: 'Menari bersama saat pentas seni.',
    quote: 'Ayo menari bersamaku!',
  },
  {
    name: 'Rafi Mahendra',
    nickname: 'Rafi',
    food: 'Sate ayam',
    color: 'Oranye',
    hobby: 'Berkebun',
    dream: 'Ilmuwan',
    memory: 'Melihat biji kacang tumbuh pertama kali.',
    quote: 'Aku punya banyak pertanyaan!',
  },
  {
    name: 'Ayla Safitri',
    nickname: 'Ayla',
    food: 'Roti keju',
    color: 'Merah muda',
    hobby: 'Membaca cerita',
    dream: 'Guru',
    memory: 'Membacakan cerita untuk boneka kelas.',
    quote: 'Satu cerita, seribu mimpi.',
  },
  {
    name: 'Damar Wicaksana',
    nickname: 'Damar',
    food: 'Mi ayam',
    color: 'Merah',
    hobby: 'Bermain musik',
    dream: 'Musisi',
    memory: 'Bermain angklung bersama seluruh kelas.',
    quote: 'Dunia lebih seru dengan lagu.',
  },
  {
    name: 'Safa Anindya',
    nickname: 'Safa',
    food: 'Es krim vanila',
    color: 'Hijau mint',
    hobby: 'Membuat prakarya',
    dream: 'Arsitek',
    memory: 'Membuat kota kecil dari kotak bekas.',
    quote: 'Aku bisa membuat sesuatu!',
  },
];
export const activities = [
  {
    title: 'A rainbow of possibilities',
    caption: 'Drawing & coloring · August 2025',
    asset: 'scene-2',
  },
  {
    title: 'A little sunshine, a lot of laughter',
    caption: 'Outdoor play · September 2025',
    asset: 'scene-1',
  },
  {
    title: 'Every question starts an adventure',
    caption: 'Classroom learning · October 2025',
    asset: 'scene-5',
  },
  { title: 'Ready, set… together!', caption: 'Sports day · February 2026', asset: 'scene-4' },
  {
    title: 'So many colors, one big family',
    caption: 'Traditional dress day · April 2026',
    asset: 'scene-3',
  },
  { title: 'The world is our classroom', caption: 'Field trip · May 2026', asset: 'scene-7' },
];
export const asset = (name: string) => `/yearbook/illustrations/${name}.svg`;
