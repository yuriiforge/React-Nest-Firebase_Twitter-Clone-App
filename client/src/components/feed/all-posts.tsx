import { postService } from '@/services/post-service';
import { useQuery } from '@tanstack/react-query';
import PostsWithAuthorsList from './posts-list';
import { Button } from '../ui/button';
import { QUERY_KEYS } from '@/lib/constants/query-keys';
import PostWithAuthorSkeleton from './post-with-author-skeleton';
import { ErrorMessage } from '../error-component';
import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const AllPosts = () => {
  const [filter, setFilter] = useState<
    'createdAt' | 'likes' | 'comments' | 'dislikes'
  >('createdAt');

  const { data, isLoading, error } = useQuery({
    queryKey: [QUERY_KEYS.ALL_POSTS, filter],
    queryFn: async () => await postService.getAllPostsWithAuthors(filter),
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
      <div className="flex justify-end mb-4">
        <label className="text-sm font-medium text-muted-foreground mb-1 mt-2 mr-3">
          Filter by
        </label>
        <Select
          value={filter}
          onValueChange={(val) =>
            setFilter(val as 'createdAt' | 'likes' | 'comments' | 'dislikes')
          }
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter posts" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="createdAt">Most Recent</SelectItem>
            <SelectItem value="likes">Most Liked</SelectItem>
            <SelectItem value="comments">Most Commented</SelectItem>
            <SelectItem value="dislikes">Most Disliked</SelectItem>
          </SelectContent>
        </Select>
      </div>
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
