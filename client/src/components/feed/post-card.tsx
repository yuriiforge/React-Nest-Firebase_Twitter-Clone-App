import { FaComment } from 'react-icons/fa';
import { AiFillLike, AiFillDislike } from 'react-icons/ai';
import type { PostWithAuthor } from '@/types/post';
import { useNavigate } from 'react-router';
import { Button } from '../ui/button';
import { formatTimeAgo } from '@/lib/utils/formatTimeAgo';

interface PostCardProps {
  post: PostWithAuthor;
}

export const PostCard = ({ post }: PostCardProps) => {
  const navigate = useNavigate();

  const onPostSelect = (postId: string) => {
    navigate(`/posts/${postId}`);
  };

  return (
    <div className="bg-gray-800 text-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-center gap-3 mb-2">
        <img
          src={post.avatar}
          alt={post.author}
          className="w-10 h-10 rounded-full border-2 border-blue-400"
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
        <div className="flex items-center gap-1 hover:text-amber-400 cursor-pointer">
          <AiFillLike /> {post.likes ?? 0}
        </div>
        <div className="flex items-center gap-1 hover:text-amber-500 cursor-pointer">
          <AiFillDislike /> {post.dislikes ?? 0}
        </div>
        <div className="flex items-center gap-1 hover:text-blue-400 cursor-pointer">
          <FaComment /> {post.comments ?? 0}
        </div>
        <Button
          className="bg-blue-500 hover:bg-blue-700"
          onClick={() => onPostSelect(post.id)}
        >
          View details
        </Button>
      </div>
    </div>
  );
};
