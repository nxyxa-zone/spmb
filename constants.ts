
import { NavItem, ScheduleItem, GalleryItem, ProgramKeahlian } from './types';

export const SCHOOL_NAME = "SMK Pancasila Seputih Mataram";
export const SCHOOL_LOGO = "https://iili.io/fGygQig.md.png";
export const NPSN = "10815125";
export const ADDRESS = "Jln. AMD Wirata Agung, Kampung Darma Agung, Kec. Seputih Mataram, Kab. Lampung Tengah, Lampung Kode Pos 34164";
export const PHONE = "085709808532";
export const EMAIL = "smkpcslamteng@gmail.com";
export const INSTAGRAM = "https://www.instagram.com/smkpancasila_official/";
export const TIKTOK = "https://www.tiktok.com/@smkpancasila_official/";
export const PRINCIPAL = "Drs. I Nengah Sriwenten, M.Pd.";
export const FORM_LINK = "https://forms.office.com/r/LffCnqnaz4";

export const NAV_ITEMS: NavItem[] = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Profil', href: '#profil' },
  { label: 'Jurusan', href: '#jurusan' },
  { label: 'Info PPDB', href: '#ppdb' },
  { label: 'Galeri', href: '#galeri' },
];

export const SCHEDULES: ScheduleItem[] = [
  { event: 'Gelombang 1', date: 'Januari - Maret 2026', description: 'Pendaftaran gelombang pertama dibuka.' },
  { event: 'Gelombang 2', date: 'April - Juni 2026', description: 'Pendaftaran gelombang kedua dibuka.' },
  { event: 'Verifikasi Berkas', date: '3 – 6 Juli 2026', description: 'Proses verifikasi berkas pendaftaran oleh panitia.' },
  { event: 'Daftar Ulang', date: '6 – 11 Juli 2026', description: 'Daftar ulang dan pengumpulan berkas ke sekolah.' },
  { event: 'MPLS', date: '13 – 18 Juli 2026', description: 'Kegiatan Masa Pengenalan Lingkungan Sekolah.' },
  { event: 'Hari Pertama Sekolah', date: '20 Juli 2026', description: 'Awal tahun ajaran baru 2026/2027.' },
];

export const PROGRAMS: ProgramKeahlian[] = [
  {
    id: 'tjkt',
    title: 'Teknik Jaringan Komputer dan Telekomunikasi (TJKT)',
    description: 'Mempelajari instalasi jaringan, administrasi server, keamanan siber, dan infrastruktur telekomunikasi modern.',
    icon: '💻'
  },
  {
    id: 'tbsm',
    title: 'Teknik dan Bisnis Sepeda Motor (TBSM)',
    description: 'Fokus pada perawatan, perbaikan, dan manajemen bisnis otomotif khususnya kendaraan roda dua.',
    icon: '🏍️'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  // Fasilitas
  { title: 'Ruang Kelas Ber-AC', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800', category: 'fasilitas' },
  { title: 'Free WiFi', image: 'https://images.unsplash.com/photo-1558486012-817176f84c6d?auto=format&fit=crop&q=80&w=800', category: 'fasilitas' },
  { title: 'Laboratorium Komputer (TJKT)', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800', category: 'fasilitas' },
  { title: 'Bengkel Sepeda Motor (TBSM)', image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800', category: 'fasilitas' },
  { title: 'Alat Praktek Lengkap', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800', category: 'fasilitas' },
  { title: 'Lapangan Olahraga', image: 'https://images.unsplash.com/photo-1544644023-71a74205565e?auto=format&fit=crop&q=80&w=800', category: 'fasilitas' },
  { title: 'Ruang Ibadah', image: 'https://images.unsplash.com/photo-1542668595-fa9394e5b686?auto=format&fit=crop&q=80&w=800', category: 'fasilitas' },
  { title: 'Toilet', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800', category: 'fasilitas' },
  { title: 'Tempat Parkir', image: 'https://images.unsplash.com/photo-1590674852885-8c84bf595390?auto=format&fit=crop&q=80&w=800', category: 'fasilitas' },

  // Ekstrakurikuler
  { title: 'OSIS', image: 'https://images.unsplash.com/photo-1523240715639-99f84d9600c2?auto=format&fit=crop&q=80&w=800', category: 'ekstrakurikuler' },
  { title: 'Paskibra', image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=800', category: 'ekstrakurikuler' },
  { title: 'Pramuka', image: 'https://images.unsplash.com/photo-1502622796232-e88458466c33?auto=format&fit=crop&q=80&w=800', category: 'ekstrakurikuler' },
  { title: 'Futsal', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800', category: 'ekstrakurikuler' },
  { title: 'Voli', image: 'https://images.unsplash.com/photo-1592656670411-b19e9fbc7035?auto=format&fit=crop&q=80&w=800', category: 'ekstrakurikuler' },
  { title: 'Coding & Robotika', image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=800', category: 'ekstrakurikuler' },
  { title: 'Welding (Pengelasan)', image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800', category: 'ekstrakurikuler' },
  { title: 'Pencak Silat', image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800', category: 'ekstrakurikuler' },
  { title: 'Tari', image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=800', category: 'ekstrakurikuler' },
  { title: 'E-Sport', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800', category: 'ekstrakurikuler' },
];
