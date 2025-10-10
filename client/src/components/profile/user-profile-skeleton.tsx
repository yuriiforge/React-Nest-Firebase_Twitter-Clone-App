const UserProfileSkeleton = () => {
  return (
    <div className="flex items-center gap-4 mb-6 animate-pulse">
      <div className="w-20 h-20 rounded-full bg-gray-800" />
      <div className="space-y-2">
        <div className="w-40 h-5 bg-gray-800 rounded" />
        <div className="w-60 h-4 bg-gray-800 rounded" />
      </div>
    </div>
  );
};

export default UserProfileSkeleton;
