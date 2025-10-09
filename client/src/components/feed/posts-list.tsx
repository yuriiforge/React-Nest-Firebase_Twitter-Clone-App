import type { PostWithAuthor } from '@/types/post';
import { PostCardWithAuthor } from './post-card';

interface Props {
  posts: PostWithAuthor[];
}

const PostsWithAuthorsList = ({ posts }: Props) => {
  if (!posts || posts.length === 0) {
    return <p className="text-gray-400 text-center">No posts available.</p>;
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
