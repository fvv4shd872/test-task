import { enrichPost } from '@/features/posts/model/images';
import type { Post } from '@/types/post';

const basePost: Post = { userId: 1, id: 7, title: 'title', body: 'body' };

const seedOf = (url: string) => url.split('/seed/')[1].split('/')[0];

describe('enrichPost', () => {
  it('uses the same photo seed for both image sizes', () => {
    const { imageThumbUrl, imageFullUrl } = enrichPost(basePost);

    expect(seedOf(imageThumbUrl)).toBe(seedOf(imageFullUrl));
    expect(imageThumbUrl).toContain('/32/32');
    expect(imageFullUrl).toContain('/300/300');
  });

  it('is deterministic for a given id', () => {
    expect(enrichPost(basePost)).toEqual(enrichPost(basePost));
  });

  it('produces different images for different ids', () => {
    const first = enrichPost({ ...basePost, id: 1 });
    const second = enrichPost({ ...basePost, id: 2 });

    expect(first.imageThumbUrl).not.toBe(second.imageThumbUrl);
  });
});
