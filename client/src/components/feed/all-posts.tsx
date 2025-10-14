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
import { Input } from '../ui/input';
import { Button } from '../ui/button';

const AllPosts = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<PostSortOptions>('createdAt');
  const [page, setPage] = useState(1);
  const limit = 10;
  const [hasMore, setHasMore] = useState(true);
  const [allPosts, setAllPosts] = useState<PostWithAuthor[]>([]);
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(handler);
  }, [search]);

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
    if (!debouncedSearch && data) {
      setAllPosts((prev) => {
        const combined = page === 1 ? data : [...prev, ...data];
        const unique = combined.filter(
          (post, index, self) =>
            self.findIndex((p) => p.id === post.id) === index
        );
        return unique;
      });
    }
  }, [data, page, debouncedSearch]);

  useEffect(() => {
    const fetchSearch = async () => {
      if (!debouncedSearch) return;
      try {
        const results = await postService.searchPosts(debouncedSearch);
        setAllPosts(results);
        setHasMore(false);
      } catch (err) {
        console.error('Search failed', err);
      }
    };
    fetchSearch();
  }, [debouncedSearch]);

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
      <div className="flex gap-2 mb-4">
        <Input
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button className="bg-blue-500 hover:bg-blue-600">Search</Button>
      </div>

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
