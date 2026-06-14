export const ROUTES = {
  POSTS: 'Posts',
  DETAILS: 'Details',
} as const;

export const SCREEN_TITLES = {
  POSTS: 'Posts',
  DETAILS: 'Details',
} as const;

export type RootStackParamList = {
  [ROUTES.POSTS]: undefined;
  [ROUTES.DETAILS]: { postId: number };
};
