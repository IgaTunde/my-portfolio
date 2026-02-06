export type StrapiCollectionResponse<T> = {
  data: T[];
  meta: unknown;
};

export type StrapiSingleResponse<T> = {
  data: T;
  meta: unknown;
};

export type StrapiImage = {
  data: null | {
    id: number;

    url: string;
    alternativeText?: string | null;
    width?: number | null;
    height?: number | null;
  };
};

export type Project = {
  id: number;

  title: string;
  slug: string;
  tagline?: string | null;
  description?: string | null;
  stack?: string[] | null; // JSON field (array) in Strapi
  liveUrl?: string | null;
  githubUrl?: string | null;
  featured?: boolean;
  order?: number | null;
  cover?: StrapiImage;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

export type CaseStudy = {
  id: number;

  problem?: string | null;
  solution?: string | null;
  challenges?: string | null;
  results?: string | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  gallery?: { data: any[] } | null;
  project?: {
    data: Project | null;
  };
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

export type Experience = {
  id: number;

  company: string;
  role: string;
  startDate?: string | null;
  endDate?: string | null;
  current?: boolean;
  highlights?: string | null;
  link?: string | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

export type Skill = {
  id: number;

  name: string;
  category: "Frontend" | "Mobile" | "Backend" | "Tools";
  order?: number | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

export type About = {
  id: number;

  headline?: string | null;
  bio?: string | null;
  location?: string | null;
  photo?: StrapiImage;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};
