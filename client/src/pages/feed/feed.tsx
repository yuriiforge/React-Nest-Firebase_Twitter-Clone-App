import { useState } from 'react';
import { PostCard } from '@/components/feed/post-card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AddNewPost from '@/components/feed/add-new-post';
import MyPosts from '@/components/feed/my-posts';

const mockPosts = [
  {
    id: '1',
    author: 'Alice Johnson',
    avatar: 'https://i.pravatar.cc/150?img=3',
    title: 'Just finished my new project! Check it out!',
    description:
      'Loving the new Vite + React setup 🔥Loving the new Vite + React setup 🔥',
    likes: 34,
    dislikes: 12,
    comments: 12,
    updatedAt: '2h ago',
  },
  {
    id: '2',
    author: 'Bob Smith',
    avatar: 'https://i.pravatar.cc/150?img=5',
    title: 'Loving the new Vite + React setup 🔥',
    description:
      'Loving the new Vite + React setup 🔥Loving the new Vite + React setup 🔥',
    likes: 21,
    dislikes: 12,
    comments: 5,
    updatedAt: '5h ago',
  },
  {
    id: '3',
    author: 'Carol Lee',
    avatar: 'https://i.pravatar.cc/150?img=7',
    title: 'Does anyone have tips on responsive Tailwind layouts?',
    description:
      'Loving the new Vite + React setup 🔥Loving the new Vite + React setup 🔥',
    likes: 15,
    dislikes: 12,
    comments: 8,
    updatedAt: '1d ago',
  },
];

const FeedPage = () => {
  const [search, setSearch] = useState('');

  const filteredPosts = mockPosts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  const tabsTriggerCss = `data-[state=active]:bg-blue-500 data-[state=active]:shadow-sm 
               text-white rounded-lg transition-all duration-300 
               hover:bg-gray-600 cursor-pointer`;

  return (
    <div className="max-w-3xl mx-auto p-4 flex flex-col gap-6">
      <Tabs defaultValue="all" className="w-full">
        {/* Tabs header */}
        <TabsList className="grid w-full grid-cols-3 bg-gray-700 p-1 gap-1">
          <TabsTrigger value="all" className={tabsTriggerCss}>
            All Posts
          </TabsTrigger>
          <TabsTrigger value="mine" className={tabsTriggerCss}>
            My Posts
          </TabsTrigger>
          <TabsTrigger value="add" className={tabsTriggerCss}>
            Add Post
          </TabsTrigger>
        </TabsList>

        {/* All Posts Tab */}
        <TabsContent value="all">
          <div className="flex gap-2 mb-4">
            <Input
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button className="bg-blue-500 hover:bg-blue-600">Search</Button>
          </div>

          {filteredPosts.length === 0 ? (
            <p className="text-gray-400 text-center">No posts found.</p>
          ) : (
            <div className="flex flex-col gap-4">
              {filteredPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}

          <div className="flex justify-center mt-4">
            <Button
              className="bg-blue-500 hover:bg-blue-600"
              onClick={() => alert('Load more posts')}
            >
              Load More
            </Button>
          </div>
        </TabsContent>

        {/* My Posts Tab */}
        <TabsContent value="mine">
          <MyPosts />
        </TabsContent>

        {/* Add New Post Tab */}
        <TabsContent value="add">
          <AddNewPost />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FeedPage;
