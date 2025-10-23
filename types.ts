
export interface StoredData {
  profileImage: string | null;
  home: HomePageData;
  about: AboutPageData;
  achievements: Achievement[];
  projects: Project[];
  gallery: GalleryData;
}

export interface HomePageData {
  introImage: string | null;
  description: string;
  quote: string;
  youtubeUrl: string;
}

export interface AboutPageData {
  image: string | null;
  details: { [key: string]: string };
  familyTree: { [key: string]: FamilyMember };
}

export interface FamilyMember {
  name: string;
  image: string | null;
}

export type FrameType = 'circle' | 'square' | 'star' | 'rectangle' | 'polaroid';

export interface Achievement {
  id: string;
  image: string;
  caption: string;
  title: string;
  frame: FrameType;
}

export interface Project {
  id: string;
  title: string;
  caption: string;
  image: string | null;
  link: string;
  tags: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  frame: FrameType;
}

export interface Album {
  id: string;
  title: string;
  images: GalleryImage[];
}

export interface GalleryData {
  albums: Album[];
  individualImages: GalleryImage[];
  backgroundMusic: boolean;
}
