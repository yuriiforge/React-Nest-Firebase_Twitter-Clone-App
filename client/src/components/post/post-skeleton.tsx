const PostSkeleton = () => {
  return (
    <div className="border border-gray-800 rounded-lg p-4 mb-4 animate-pulse">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-gray-800 rounded-full" />
        <div className="w-32 h-4 bg-gray-800 rounded" />
      </div>
      <div className="w-full h-4 bg-gray-800 rounded mb-2" />
      <div className="w-3/4 h-4 bg-gray-800 rounded" />
    </div>
  );
};

export default PostSkeleton;
