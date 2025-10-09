import { useState } from 'react';
import { type Post } from '@/types/post';
import { Button } from '@/components/ui/button';
import EditPostForm from './edit-post';

interface PostContentProps {
  post: Post;
  isOwner: boolean;
}

export const PostContent = ({ post, isOwner }: PostContentProps) => {
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return <EditPostForm post={post} onCancel={() => setIsEditing(false)} />;
  }

  return (
    <div className="relative">
      {isOwner && (
        <Button
          className="absolute top-0 right-0 bg-gray-600 hover:bg-gray-500"
          onClick={() => setIsEditing(true)}
        >
          Edit
        </Button>
      )}
      <h2 className="text-2xl font-bold mb-3">{post.title}</h2>
      <p className="text-gray-300 leading-relaxed whitespace-pre-wrap mb-2">
        {post.description}
      </p>
      {post.photoUrl && (
        <img
          src={post.photoUrl}
          alt={post.title}
          className="rounded-lg mb-4 max-h-[500px] object-cover w-full"
        />
      )}
    </div>
  );
};
