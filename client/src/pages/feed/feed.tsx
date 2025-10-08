import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AddNewPost from '@/components/feed/add-new-post';
import MyPosts from '@/components/feed/my-posts';
import AllPosts from '@/components/feed/all-posts';

const FeedPage = () => {
  const [search, setSearch] = useState('');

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

          <AllPosts />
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
