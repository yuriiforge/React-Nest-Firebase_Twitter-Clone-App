import { useQuery } from '@tanstack/react-query';
import PostsWithAuthorsList from './posts-list';
import { postService } from '@/services/post-service';

const MyPosts = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['my-posts'],
    queryFn: async () => await postService.getMyPosts(),
  });

  if (isLoading) return <p className="text-gray-400">Loading...</p>;
  if (error) return <p className="text-red-500">Failed to load posts</p>;

  return <PostsWithAuthorsList posts={data || []} />;
};

export default MyPosts;
