import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { userService } from '@/services/user-service';
import { postService } from '@/services/post-service';
import PostsList from '@/components/feed/posts-list';

const UserProfilePage = () => {
  const { userId } = useParams<{ userId: string }>();

  const { data: user } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => userService.getUserById(userId!),
    enabled: !!userId,
  });

  const { data: posts } = useQuery({
    queryKey: ['user-posts', userId],
    queryFn: () => postService.getPostsOfUser(userId!),
    enabled: !!userId,
  });

  if (!user) return <p>Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto text-white mt-8">
      <div className="flex items-center gap-4 mb-6">
        <img
          src={user.photoURL ?? '/default-avatar.png'}
          alt={user.firstName!}
          className="w-20 h-20 rounded-full border-4 border-blue-400"
        />
        <div>
          <h2 className="text-2xl font-semibold">
            {user.firstName} {user.lastName}
          </h2>
          <p className="text-gray-400">{user.email}</p>
        </div>
      </div>

      <h3 className="text-xl font-bold mb-4">Posts by {user.firstName}</h3>
      <PostsList posts={posts ?? []} />
    </div>
  );
};

export default UserProfilePage;
