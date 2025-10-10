import type { Post } from '@/types/post';
import { SimplePostCard } from './simple-post-card';
import { ErrorMessage } from '../error-component';

interface Props {
  posts: Post[];
}

const SimplePostsList = ({ posts }: Props) => {
  if (!posts || posts.length === 0) {
    return <ErrorMessage message="Posts are not available :(" />;
  }

  return (
    <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-5">
      {posts.map((post) => (
        <SimplePostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default SimplePostsList;
