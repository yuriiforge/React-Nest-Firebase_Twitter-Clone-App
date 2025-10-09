import { postService } from '@/services/post-service';
import { useQuery } from '@tanstack/react-query';
import PostsWithAuthorsList from './posts-list';
import { Button } from '../ui/button';

const AllPosts = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['all-posts'],
    queryFn: async () => await postService.getAllPostsWithAuthors(),
  });

  if (isLoading) return <p className="text-gray-400">Loading...</p>;
  if (error) return <p className="text-red-500">Failed to load posts</p>;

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
