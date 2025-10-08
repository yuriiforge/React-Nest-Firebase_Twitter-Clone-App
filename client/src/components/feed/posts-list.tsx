import type { PostWithAuthor } from '@/types/post';
import { PostCard } from './post-card';

interface Props {
  posts: PostWithAuthor[];
}

const PostsList = ({ posts }: Props) => {
  if (!posts || posts.length === 0) {
    return <p className="text-gray-400 text-center">No posts available.</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default PostsList;
