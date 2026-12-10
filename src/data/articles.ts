import { ARTICLES_PART_1, FashionArticle } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';
import { ARTICLES_PART_3 } from './articlesPart3';

export type { FashionArticle };

export const ARTICLES: FashionArticle[] = [
  ...ARTICLES_PART_1,
  ...ARTICLES_PART_2,
  ...ARTICLES_PART_3,
];

export const ARTICLE_CATEGORIES = Array.from(new Set(ARTICLES.map((a) => a.category)));

export function getArticleBySlug(slug: string): FashionArticle | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
