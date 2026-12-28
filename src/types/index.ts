export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  categories: string[];
  tags: string[];
  published: boolean;
}

export interface BirdNote {
  id: string;
  species: string;
  scientificName: string;
  date: string;
  location: string;
  notes: string;
  imageUrl?: string;
  tags: string[];
}

export interface Comment {
  id: string;
  postId: string;
  author: string;
  content: string;
  createdAt: string;
  approved: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
}
