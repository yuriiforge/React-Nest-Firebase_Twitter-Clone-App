import type { PostWithAuthor } from '@/types/post';
import { PostCardWithAuthor } from './post-card';
import { ErrorMessage } from '../error-component';

interface Props {
  posts: PostWithAuthor[];
}

const PostsWithAuthorsList = ({ posts }: Props) => {
  if (!posts || posts.length === 0) {
    return <ErrorMessage message="Posts are not available :(" />;
  }

  return (
    <div className="flex flex-col gap-4">
      {posts.map((post) => (
        <PostCardWithAuthor key={post.id} post={post} />
      ))}
    </div>
  );
};

export default PostsWithAuthorsList;
