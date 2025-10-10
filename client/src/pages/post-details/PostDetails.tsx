import { useQuery } from '@tanstack/react-query';
import { postService } from '@/services/post-service';

import { useParams } from 'react-router';
import { formatTimeAgo } from '@/lib/utils/formatTimeAgo';
import PostActions from '@/components/post/post-actions';
import { useLikes } from '@/lib/hooks/useLikes';
import { useUserStore } from '@/lib/store/user-store';
import { PostContent } from '@/components/post/post-content';
import { useState } from 'react';
import CommentSection from '@/components/post/comment-section';
import { QUERY_KEYS } from '@/lib/constants/query-keys';

const PostDetailsPage = () => {
  const { user } = useUserStore();
  const params = useParams();
  const postId = params?.id;
  const [showComments, setShowComments] = useState(false);

  const {
    data: post,
    isLoading,
    error,
  } = useQuery({
    queryKey: [QUERY_KEYS.SINGLE_POST, postId],
    queryFn: async () => {
      if (!postId) throw new Error('Post ID missing');
      return await postService.getPostWithAuthorById(postId);
    },
  });

  const { hasLiked, hasDisliked, userId } = useLikes(post);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Failed to load post</p>;
  if (!post) return <p>Post not found</p>;

  const isOwner = !!user && user.id === post.userId;

  const toggleComments = () => {
    setShowComments((prev) => !prev);
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-gray-800 p-6 rounded-xl shadow-md text-white">
      <div className="relative flex items-center gap-4 mb-4">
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
      <PostContent post={post} isOwner={isOwner} />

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
          onCommentClick={toggleComments}
        />
      </div>

      {showComments && (
        <div className="mt-4">
          <CommentSection postId={post.id} />
        </div>
      )}
    </div>
  );
};

export default PostDetailsPage;
