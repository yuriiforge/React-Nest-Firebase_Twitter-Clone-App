import { postService } from '@/services/post-service';
import { useQuery } from '@tanstack/react-query';
import PostsWithAuthorsList from './posts-list';
import { Button } from '../ui/button';
import { QUERY_KEYS } from '@/lib/constants/query-keys';
import PostWithAuthorSkeleton from './post-with-author-skeleton';
import { ErrorMessage } from '../error-component';

const AllPosts = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: [QUERY_KEYS.ALL_POSTS],
    queryFn: async () => await postService.getAllPostsWithAuthors(),
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <PostWithAuthorSkeleton key={i} />
        ))}
      </div>
    );
  }
  if (error) return <ErrorMessage />;

  return (
    <>
      <PostsWithAuthorsList posts={data || []} />
      <div className="flex justify-center mt-4">
        <Button
          className="bg-blue-500 hover:bg-blue-600"
          onClick={() => alert('Load more posts')}
        >
          Load More
        </Button>
      </div>
    </>
  );
};

export default AllPosts;
