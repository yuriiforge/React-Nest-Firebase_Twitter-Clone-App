import type { PostWithAuthor } from '@/types/post';
import { useNavigate } from 'react-router';
import { formatTimeAgo } from '@/lib/utils/formatTimeAgo';
import { ROUTES } from '@/lib/constants/routes';
import PostActions from '../post/post-actions';
import { useLikes } from '@/lib/hooks/useLikes';
import { useState } from 'react';
import CommentSection from '../post/comment-section';

interface PostCardWithAuthorProps {
  post: PostWithAuthor;
}

export const PostCardWithAuthor = ({ post }: PostCardWithAuthorProps) => {
  const navigate = useNavigate();
  const { hasLiked, hasDisliked, userId } = useLikes(post);
  const [showComments, setShowComments] = useState(false);

  const onPostSelect = (postId: string) => {
    navigate(ROUTES.POST_DETAILS(postId));
  };

  const onUserSelect = (userId: string) => {
    navigate(ROUTES.USER_PROFILE(userId));
  };

  const toggleComments = () => setShowComments((prev) => !prev);

  return (
    <div className="bg-gray-800 text-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-center gap-3 mb-2">
        <img
          src={post.avatar || '/default.jpg'}
          alt={post.author}
          className="w-10 h-10 rounded-full border-2 border-blue-400"
          onClick={() => onUserSelect(post.userId)}
        />
        <div>
          <p className="font-semibold">{post.author}</p>
          <p className="text-xs text-gray-400">
            {formatTimeAgo(post.updatedAt)}
          </p>
        </div>
      </div>

      <p className="mb-3">{post.title}</p>

      <div className="flex gap-4 text-gray-300">
        <PostActions
          userId={userId!}
          likes={post.likes ?? 0}
          dislikes={post.dislikes ?? 0}
          hasLiked={hasLiked}
          hasDisliked={hasDisliked}
          comments={post.comments ?? 0}
          postId={post.id}
          onPostSelect={onPostSelect}
          showDetails
          onCommentClick={toggleComments}
        />
      </div>
      {showComments && <CommentSection postId={post.id} />}
    </div>
  );
};
