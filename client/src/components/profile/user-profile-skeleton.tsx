import { Skeleton } from '../ui/skeleton';

const UserProfileSkeleton = () => {
  return (
    <div className="flex items-center gap-4 mb-6">
      <Skeleton className="w-20 h-20 rounded-full" />

      <div className="space-y-2">
        <Skeleton className="w-40 h-5 rounded" />
        <Skeleton className="w-60 h-4 rounded" />
      </div>
    </div>
  );
};

export default UserProfileSkeleton;
