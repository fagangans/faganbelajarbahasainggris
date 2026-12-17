import library from './osnResources.json';
import reviews from './osnVideoReview.json';

export const evaluated = new Map(reviews.map((item) => [item.id, item]));

export function recommendation(item, module) {
  const review = evaluated.get(item.id);
  return review?.recommended && (!module || review.modules.includes(module)) ? review : null;
}

export function getModuleVideos(module) {
  return library.videos.filter((item) => recommendation(item, module))
    .sort((a, b) => (b.views ?? -1) - (a.views ?? -1))
    .map((item) => ({ ...item, summary: recommendation(item, module).summary }));
}
