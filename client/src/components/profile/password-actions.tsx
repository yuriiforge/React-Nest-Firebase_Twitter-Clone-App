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

const PasswordActions = () => {
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<PasswordActionsForm>({
    resolver: zodResolver(passworActionsdSchema),
  });

  const onSubmit = async (data: PasswordActionsForm) => {
    try {
      await userService.changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      });
      alert('Password updated successfully');
    } catch (err) {
      console.error(err);
      alert('Failed to update password');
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

      <Button type="submit" disabled={isSubmitting} className="w-40">
        {isSubmitting ? 'Updating...' : 'Update Password'}
      </Button>
    </form>
  );
};

export default PasswordActions;
