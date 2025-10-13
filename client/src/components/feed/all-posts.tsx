import { postService } from '@/services/post-service';
import { useQuery } from '@tanstack/react-query';
import PostsWithAuthorsList from './posts-list';
import { QUERY_KEYS } from '@/lib/constants/query-keys';
import PostWithAuthorSkeleton from './post-with-author-skeleton';
import { ErrorMessage } from '../error-component';
import { useEffect, useState } from 'react';

import type { PostSortOptions } from '@/types/post-sort-options';
import type { PostWithAuthor } from '@/types/post';
import { PostFilterSelect } from './post-filter-select';
import { LoadMoreButton } from './load-more-button';

const AllPosts = () => {
  const [filter, setFilter] = useState<PostSortOptions>('createdAt');
  const [page, setPage] = useState(1);
  const limit = 10;
  const [hasMore, setHasMore] = useState(true);
  const [allPosts, setAllPosts] = useState<PostWithAuthor[]>([]);

  const { data, isLoading, error } = useQuery({
    queryKey: [QUERY_KEYS.ALL_POSTS, filter, page, limit],
    queryFn: async () => {
      const response = await postService.getAllPostsWithAuthors(
        filter,
        page,
        limit
      );
      setHasMore(response.length === limit);
      return response;
    },
  });

  useEffect(() => {
    if (data) {
      setAllPosts((prev) => {
        const combined = page === 1 ? data : [...prev, ...data];
        const unique = combined.filter(
          (post, index, self) =>
            self.findIndex((p) => p.id === post.id) === index
        );
        return unique;
      });
    }
  }, [data, page]);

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
      <PostFilterSelect filter={filter} onChange={setFilter} />
      <PostsWithAuthorsList posts={allPosts} />

      <LoadMoreButton
        hasMore={hasMore}
        onClick={() => setPage((prev) => prev + 1)}
      />
    </>
  );
};

export default AllPosts;
