import { useQuery } from '@tanstack/react-query';
import PostsWithAuthorsList from './posts-list';
import { postService } from '@/services/post-service';
import { QUERY_KEYS } from '@/lib/constants/query-keys';
import PostWithAuthorSkeleton from './post-with-author-skeleton';
import { ErrorMessage } from '../error-component';

const MyPosts = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: [QUERY_KEYS.MY_POSTS],
    queryFn: async () => await postService.getMyPosts(),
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
  if (data?.length === 0) return <p>I don't have any posts yet</p>;
  if (error) return <ErrorMessage />;

  return <PostsWithAuthorsList posts={data || []} />;
};

export default MyPosts;
