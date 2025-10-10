import { Button } from './ui/button';

interface ErrorMessageProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message = 'Oops! Something went wrong.',
  onRetry,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-6 bg-red-100 rounded-lg text-red-700 space-y-2">
      <p className="text-lg font-semibold">{message}</p>
      {onRetry && (
        <Button
          onClick={onRetry}
          className="bg-red-500 hover:bg-red-600 text-white"
        >
          Retry
        </Button>
      )}
    </div>
  );
};
