export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export type EnrichedPost = Post & {
  imageThumbUrl: string;
  imageFullUrl: string;
};
