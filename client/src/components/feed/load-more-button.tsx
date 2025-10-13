import { Button } from '../ui/button';

interface LoadMoreButtonProps {
  hasMore: boolean;
  onClick: () => void;
}

export const LoadMoreButton = ({ hasMore, onClick }: LoadMoreButtonProps) => (
  <div className="flex justify-center mt-4">
    <Button
      className="bg-blue-500 hover:bg-blue-600"
      disabled={!hasMore}
      onClick={onClick}
    >
      {hasMore ? 'Load More' : 'No More Posts'}
    </Button>
  </div>
);
