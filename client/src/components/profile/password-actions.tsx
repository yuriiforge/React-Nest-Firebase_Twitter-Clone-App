import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { userService } from '@/services/user-service';
import {
  passworActionsdSchema,
  type PasswordActionsForm,
} from '@/lib/schemas/password-actions-schema';
import toast from 'react-hot-toast';

const PasswordActions = () => {
  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting },
  } = useForm<PasswordActionsForm>({
    resolver: zodResolver(passworActionsdSchema),
  });

  const onSubmit = async (data: PasswordActionsForm) => {
    const toastId = toast.loading('Updating password...');

    try {
      await userService.changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      });
      toast.success('Password updated successfully!', { id: toastId });
      reset();
    } catch (err) {
      console.error(err);

      let message = 'Failed to update password';
      if (err instanceof Error) message = err.message;

      toast.error(message, { id: toastId });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 mt-6 border-t pt-4"
    >
      <h2 className="text-xl font-semibold">Change Password</h2>

      <Controller
        name="currentPassword"
        control={control}
        render={({ field }) => (
          <div className="flex flex-col gap-1">
            <Label htmlFor="currentPassword">Current Password</Label>
            <Input {...field} id="currentPassword" type="password" />
          </div>
        )}
      />

      <Controller
        name="newPassword"
        control={control}
        render={({ field }) => (
          <div className="flex flex-col gap-1">
            <Label htmlFor="newPassword">New Password</Label>
            <Input {...field} id="newPassword" type="password" />
          </div>
        )}
      />

      <Controller
        name="confirmPassword"
        control={control}
        render={({ field }) => (
          <div className="flex flex-col gap-1">
            <Label htmlFor="confirmPassword">Confirm New Password</Label>
            <Input {...field} id="confirmPassword" type="password" />
          </div>
        )}
      />

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-40 bg-sky-500 hover:bg-sky-600"
      >
        {isSubmitting ? 'Updating...' : 'Update Password'}
      </Button>
    </form>
  );
};

export default PasswordActions;
