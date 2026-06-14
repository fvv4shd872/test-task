import { API_BASE_URL, POSTS_PATH } from '@/constants/config';
import type { Post } from '@/types/post';

export const fetchPosts = async (signal?: AbortSignal): Promise<Post[]> => {
  const response = await fetch(`${API_BASE_URL}${POSTS_PATH}`, { signal });

  if (!response.ok) {
    throw new Error(`Failed to load posts (${response.status})`);
  }

  return response.json() as Promise<Post[]>;
};
