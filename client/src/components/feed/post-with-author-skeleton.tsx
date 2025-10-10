import { Skeleton } from '@/components/ui/skeleton';

const PostWithAuthorSkeleton = () => {
  return (
    <div className="bg-gray-800 text-white rounded-xl p-4 shadow-md animate-pulse">
      <div className="flex items-center gap-3 mb-3">
        <Skeleton className="w-10 h-10 rounded-full bg-gray-700" />
        <div className="flex flex-col gap-1">
          <Skeleton className="w-24 h-4 bg-gray-700 rounded" />
          <Skeleton className="w-16 h-3 bg-gray-700 rounded" />
        </div>
      </div>

      <Skeleton className="w-3/4 h-4 bg-gray-700 rounded mb-2" />

      <div className="flex flex-col gap-2 mb-3">
        <Skeleton className="w-full h-3 bg-gray-700 rounded" />
        <Skeleton className="w-5/6 h-3 bg-gray-700 rounded" />
      </div>

      <div className="flex gap-4">
        <Skeleton className="w-12 h-4 bg-gray-700 rounded" />
        <Skeleton className="w-12 h-4 bg-gray-700 rounded" />
        <Skeleton className="w-12 h-4 bg-gray-700 rounded" />
      </div>
    </div>
  );
};

export default PostWithAuthorSkeleton;
