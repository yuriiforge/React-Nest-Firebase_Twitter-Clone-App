// pages/FeedPage.tsx
import { useState } from 'react';
import { PostCard } from '@/components/feed/post-card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const mockPosts = [
  {
    id: '1',
    author: 'Alice Johnson',
    avatar: 'https://i.pravatar.cc/150?img=3',
    content: 'Just finished my new project! Check it out!',
    likes: 34,
    comments: 12,
    timestamp: '2h ago',
  },
  {
    id: '2',
    author: 'Bob Smith',
    avatar: 'https://i.pravatar.cc/150?img=5',
    content: 'Loving the new Vite + React setup 🔥',
    likes: 21,
    comments: 5,
    timestamp: '5h ago',
  },
  {
    id: '3',
    author: 'Carol Lee',
    avatar: 'https://i.pravatar.cc/150?img=7',
    content: 'Does anyone have tips on responsive Tailwind layouts?',
    likes: 15,
    comments: 8,
    timestamp: '1d ago',
  },
];

const FeedPage = () => {
  const [search, setSearch] = useState('');

  const filteredPosts = mockPosts.filter((post) =>
    post.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto p-4 flex flex-col gap-6">
      <div className="flex gap-2">
        <Input
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button className="bg-blue-500 hover:bg-blue-600" onClick={() => {}}>
          Search
        </Button>
      </div>

      {filteredPosts.length === 0 && (
        <p className="text-gray-400 text-center">No posts found.</p>
      )}

      <div className="flex flex-col gap-4">
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      <div className="flex justify-center mt-4">
        <Button
          className="bg-blue-500 hover:bg-blue-600"
          onClick={() => alert('Load more posts')}
        >
          Load More
        </Button>
      </div>
    </div>
  );
};

export default FeedPage;
