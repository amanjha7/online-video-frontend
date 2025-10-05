export interface Video {
  _id?: string;
  title: string;
  url: string;
  description?: string;
  duration?: number;
  subject: string; // subject id
  tags?: string[];
  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
  thumbnailUrl?:string;
}
