import { PostWithAuthor } from '../post/entities/post-with-author';

export type AlgoliaPostWithAuthor = PostWithAuthor & {
  objectID: string;
  createdAt: Date;
};
