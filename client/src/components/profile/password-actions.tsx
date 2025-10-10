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
import { useMutation } from '@tanstack/react-query';

const PasswordActions = () => {
  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting },
  } = useForm<PasswordActionsForm>({
    resolver: zodResolver(passworActionsdSchema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (data: PasswordActionsForm) =>
      userService.changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      }),

    onMutate: () => {
      toast.loading('Updating password...', { id: 'update-password' });
    },

    onSuccess: () => {
      toast.success('Password updated successfully!', {
        id: 'update-password',
      });
      reset();
    },

    onError: (error: unknown) => {
      let message = 'Failed to update password';
      if (error instanceof Error) message = error.message;
      toast.error(message, { id: 'update-password' });
    },
  });

  const onSubmit = (data: PasswordActionsForm) => {
    mutate(data);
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
        disabled={isPending}
        className="w-40 bg-sky-500 hover:bg-sky-600"
      >
        {isSubmitting ? 'Updating...' : 'Update Password'}
      </Button>
    </form>
  );
};

export default PasswordActions;
