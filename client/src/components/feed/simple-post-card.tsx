import type { Post } from '@/types/post';
import { FaComment } from 'react-icons/fa';
import { AiFillLike, AiFillDislike } from 'react-icons/ai';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router';
import { ROUTES } from '@/lib/constants/routes';

interface SimplePostCardProps {
  post: Post;
}

export const SimplePostCard = ({ post }: SimplePostCardProps) => {
  const navigate = useNavigate();

  const onPostSelect = (postId: string) => {
    navigate(ROUTES.POST_DETAILS(postId));
  };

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
        <div className="flex items-center gap-1 hover:text-amber-400 cursor-pointer">
          <AiFillLike />
          <span>{post.likes ?? 0}</span>
        </div>
        <div className="flex items-center gap-1 hover:text-amber-500 cursor-pointer">
          <AiFillDislike />
          <span>{post.dislikes ?? 0}</span>
        </div>
        <div className="flex items-center gap-1 hover:text-blue-400 cursor-pointer">
          <FaComment />
          <span>{post.comments ?? 0}</span>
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
