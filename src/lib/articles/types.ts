export interface ArticleSection {
  heading: string;
  body: string;
}

export interface ArticleFAQ {
  question: string;
  answer: string;
}

export interface ArticleData {
  slug: string;
  h1: string;
  title: string;
  metaDescription: string;
  summary: string;
  sections: ArticleSection[];
  faqs?: ArticleFAQ[];
}
