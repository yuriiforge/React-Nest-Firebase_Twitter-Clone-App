import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { userService } from '@/services/user-service';
import toast from 'react-hot-toast';

const ResetPasswordModal = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleReset = async () => {
    if (!email) {
      toast.error('Please enter your email');
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading('Sending password reset email...');

    try {
      await userService.resetPassword(email);
      toast.success('Password reset email sent!', { id: toastId });
      setEmail('');
    } catch (err: unknown) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : 'Failed to send email', {
        id: toastId,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="link" className="text-sky-500 hover:underline">
          Forgot password?
        </Button>
      </DialogTrigger>
      <DialogContent className="w-80">
        <DialogHeader>
          <DialogTitle>Reset Password</DialogTitle>
          <DialogDescription>
            Enter your email and we will send you a link to reset your password.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-2 mt-4">
          <Input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button
            onClick={handleReset}
            disabled={isSubmitting}
            className="bg-sky-500 hover:bg-sky-600"
          >
            {isSubmitting ? 'Sending...' : 'Send Reset Email'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ResetPasswordModal;
