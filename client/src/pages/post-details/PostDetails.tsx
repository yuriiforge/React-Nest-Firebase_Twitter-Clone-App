import { useQuery } from '@tanstack/react-query';
import { postService } from '@/services/post-service';

import { useParams } from 'react-router';
import { formatTimeAgo } from '@/lib/utils/formatTimeAgo';
import PostActions from '@/components/post/post-actions';
import { useLikes } from '@/lib/hooks/useLikes';

const PostDetailsPage = () => {
  const params = useParams();
  const postId = params?.id;

  const {
    data: post,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['post', postId],
    queryFn: async () => {
      if (!postId) throw new Error('Post ID missing');
      return await postService.getPostWithAuthorById(postId);
    },
  });

  const { hasLiked, hasDisliked, userId } = useLikes(post);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Failed to load post</p>;
  if (!post) return <p>Post not found</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-gray-800 p-6 rounded-xl shadow-md text-white">
      <div className="flex items-center gap-4 mb-4">
        <img
          src={post.avatar}
          alt={post.author}
          className="w-12 h-12 rounded-full border-2 border-blue-400"
        />
        <div>
          <p className="font-semibold">{post.author}</p>
          <p className="text-gray-400 text-sm">
            {formatTimeAgo(post.updatedAt)}
          </p>
        </div>
      </div>

      {/* Post content */}
      <h2 className="text-xl font-bold mb-2">{post.title}</h2>
      <p className="mb-4">{post.description}</p>

      {post.photoUrl && (
        <img
          src={post.photoUrl}
          alt="Post image"
          className="rounded-md mb-4 max-h-[400px] object-cover w-full"
        />
      )}

      {/* Post stats */}
      <div className="flex gap-6 text-gray-300">
        <PostActions
          userId={userId!}
          likes={post.likes ?? 0}
          dislikes={post.dislikes ?? 0}
          hasDisliked={hasDisliked}
          hasLiked={hasLiked}
          comments={post.comments ?? 0}
          postId={post.id}
          showDetails={false}
        />
      </div>
    </div>
  );
};

export default PostDetailsPage;
