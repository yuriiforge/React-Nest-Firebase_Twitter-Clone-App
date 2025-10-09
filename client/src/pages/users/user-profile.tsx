import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { userService } from '@/services/user-service';
import { postService } from '@/services/post-service';
import SimplePostsList from '@/components/feed/simple-posts-list';

const UserProfilePage = () => {
  const { id } = useParams<{ id: string }>();
  console.log(id);
  const { data: user } = useQuery({
    queryKey: ['user', id],
    queryFn: () => userService.getUserById(id!),
  });

  const { data: posts } = useQuery({
    queryKey: ['user-posts', id],
    queryFn: () => postService.getPostsOfUser(id!),
  });

  if (!user) return <p>Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto text-white mt-8">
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
      <SimplePostsList posts={posts ?? []} />
    </div>
  );
};

export default UserProfilePage;
