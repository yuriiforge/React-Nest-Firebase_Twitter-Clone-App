import { toast } from 'react-hot-toast';

export function handleAppError(
  err: unknown,
  fallbackMessage = 'Something went wrong'
) {
  console.error(err);

  const message =
    err instanceof Error
      ? err.message
      : typeof err === 'string'
      ? err
      : fallbackMessage;

  toast.error(message);
}
