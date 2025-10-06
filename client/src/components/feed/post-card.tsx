import { FaComment } from 'react-icons/fa';
import { AiFillLike, AiFillDislike } from 'react-icons/ai';

interface PostCardProps {
  post: {
    id: string;
    author: string;
    avatar: string;
    content: string;
    likes: number;
    comments: number;
    timestamp: string;
  };
}

export const PostCard = ({ post }: PostCardProps) => {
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
          <p className="text-xs text-gray-400">{post.timestamp}</p>
        </div>
      </div>

      <p className="mb-3">{post.content}</p>

      <div className="flex gap-4 text-gray-300">
        <div className="flex items-center gap-1 hover:text-amber-400 cursor-pointer">
          <AiFillLike /> {post.likes}
        </div>
        <div className="flex items-center gap-1 hover:text-amber-500 cursor-pointer">
          <AiFillDislike /> {post.likes}
        </div>
        <div className="flex items-center gap-1 hover:text-blue-400 cursor-pointer">
          <FaComment /> {post.comments}
        </div>
      </div>
    </div>
  );
};
