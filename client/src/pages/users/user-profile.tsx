import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { userService } from '@/services/user-service';
import { postService } from '@/services/post-service';
import SimplePostsList from '@/components/feed/simple-posts-list';
import { ErrorMessage } from '@/components/error-component';
import UserProfileSkeleton from '@/components/profile/user-profile-skeleton';
import PostSkeleton from '@/components/post/post-skeleton';
import { QUERY_KEYS } from '@/lib/constants/query-keys';

const UserProfilePage = () => {
  const { id } = useParams<{ id: string }>();

  const {
    data: user,
    isLoading: isUserLoading,
    isError: isUserError,
  } = useQuery({
    queryKey: [QUERY_KEYS.USER, id],
    queryFn: () => userService.getUserById(id!),
    enabled: !!id,
  });

  const {
    data: posts,
    isLoading: isPostsLoading,
    isError: isPostsError,
  } = useQuery({
    queryKey: [QUERY_KEYS.USER_POSTS, id],
    queryFn: () => postService.getPostsOfUser(id!),
    enabled: !!id,
  });

  if (isUserError)
    return <ErrorMessage message="Failed to load user profile." />;

  return (
    <div className="max-w-5xl mx-auto text-white mt-8">
      {isUserLoading ? (
        <UserProfileSkeleton />
      ) : (
        user && (
          <div className="flex items-center gap-4 mb-6">
            <img
              src={user.photoURL ?? '/default-avatar.png'}
              alt={user.firstName || 'User avatar'}
              className="w-20 h-20 rounded-full border-4 border-blue-400 object-cover"
            />
            <div>
              <h2 className="text-2xl font-semibold">
                {user.firstName} {user.lastName}
              </h2>
              <p className="text-gray-400">{user.email}</p>
            </div>
          </div>
        )
      )}

      <h3 className="text-xl font-bold mb-4">
        Posts by {user?.firstName || 'User'}
      </h3>
      {isPostsError ? (
        <ErrorMessage message="Failed to load user's posts." />
      ) : isPostsLoading ? (
        <>
          <PostSkeleton />
          <PostSkeleton />
          <PostSkeleton />
        </>
      ) : posts?.length ? (
        <SimplePostsList posts={posts} />
      ) : (
        <p className="text-gray-500 italic">No posts yet.</p>
      )}
    </div>
  );
};

export default UserProfilePage;
