
export interface NavItem {
  label: string;
  href: string;
}

export interface ScheduleItem {
  event: string;
  date: string;
  description: string;
}

export interface GalleryItem {
  title: string;
  image: string;
  category: 'fasilitas' | 'ekstrakurikuler';
}

export interface ProgramKeahlian {
  id: string;
  title: string;
  description: string;
  icon: string;
}
