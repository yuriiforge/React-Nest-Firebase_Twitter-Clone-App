import type { Post } from '@/types/post';
import { useNavigate } from 'react-router';
import { ROUTES } from '@/lib/constants/routes';
import PostActions from '../post/post-actions';
import { useLikes } from '@/lib/hooks/useLikes';
import { useState } from 'react';
import CommentSection from '../post/comment-section';

interface SimplePostCardProps {
  post: Post;
}

export const SimplePostCard = ({ post }: SimplePostCardProps) => {
  const navigate = useNavigate();
  const { hasLiked, hasDisliked, userId } = useLikes(post);
  const [showComments, setShowComments] = useState(false);

  const onPostSelect = (postId: string) => {
    navigate(ROUTES.POST_DETAILS(postId));
  };

  const toggleComments = () => setShowComments((prev) => !prev);

  return (
    <div className="w-full bg-gray-800 text-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow flex flex-col justify-between">
      <div>
        <img
          src={post.photoUrl || '/default.jpg'}
          alt={post.title}
          className="w-full h-48 object-cover rounded-lg mb-3"
        />

        <h3 className="font-semibold text-lg mb-2">{post.title}</h3>
        <p className="text-gray-300 break-words line-clamp-3">
          {post.description}
        </p>
      </div>

      <div className="flex items-center gap-4 text-gray-400 mt-4 pt-3 border-t border-gray-700">
        <PostActions
          userId={userId!}
          likes={post.likes ?? 0}
          dislikes={post.dislikes ?? 0}
          hasLiked={hasLiked}
          hasDisliked={hasDisliked}
          comments={post.comments ?? 0}
          postId={post.id}
          onPostSelect={onPostSelect}
          showDetails={true}
          onCommentClick={toggleComments}
        />
      </div>
      {showComments && <CommentSection postId={post.id} />}
    </div>
  );
};
