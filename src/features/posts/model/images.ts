import { Faker, en } from '@faker-js/faker';
import { IMAGE_SIZE } from '@/constants/config';
import type { EnrichedPost, Post } from '@/types/post';

const faker = new Faker({ locale: [en] });

const imageUrl = (id: number, size: number): string => {
  faker.seed(id);
  return faker.image.url({ width: size, height: size });
};

export const enrichPost = (post: Post): EnrichedPost => ({
  ...post,
  imageThumbUrl: imageUrl(post.id, IMAGE_SIZE.THUMB),
  imageFullUrl: imageUrl(post.id, IMAGE_SIZE.FULL),
});

export const enrichPosts = (posts: Post[]): EnrichedPost[] =>
  posts.map(enrichPost);
