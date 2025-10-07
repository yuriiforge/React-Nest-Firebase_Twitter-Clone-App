import { Button } from '@/components/ui/button';
import { auth } from '@/config/firebase-config';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { sendEmailVerification } from 'firebase/auth';
import { handleAppError } from '@/lib/utils/handleAppError';

interface Props {
  onVerified?: () => void;
}

const EmailVerificationBanner = ({ onVerified }: Props) => {
  const [sending, setSending] = useState(false);

  const handleResend = async () => {
    const firebaseUser = auth.currentUser;
    if (!firebaseUser) return;

    try {
      setSending(true);
      await sendEmailVerification(firebaseUser);
      toast.success('Verification email sent!');
    } catch (err) {
      handleAppError(err, 'Failed to send verification mail');
    } finally {
      setSending(false);
    }
  };

  const handleCheckVerified = async () => {
    if (!auth.currentUser) return;

    await auth.currentUser.reload();
    if (auth.currentUser.emailVerified) {
      toast.success('Email verified!');
      onVerified?.();
    } else {
      toast('Email is still not verified');
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm z-50">
      <div className="bg-gray-100 border border-gray-300 text-gray-800 p-6 rounded-xl flex flex-col gap-4 shadow-md max-w-md w-full mx-4">
        <p className="text-center font-medium">
          Please verify your email to gain full access to the app.
        </p>

        <div className="flex justify-center gap-3">
          <Button
            onClick={handleResend}
            disabled={sending}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            {sending ? 'Sending...' : 'Resend Email'}
          </Button>
          <Button
            onClick={handleCheckVerified}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg"
          >
            I Verified
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EmailVerificationBanner;
