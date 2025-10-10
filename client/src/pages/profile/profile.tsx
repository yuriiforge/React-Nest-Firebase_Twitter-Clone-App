import { useUserStore } from '@/lib/store/user-store';
import { authService } from '@/services/auth-service';
import { Button } from '@/components/ui/button';
import { userService } from '@/services/user-service';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  profileSchema,
  type ProfileSchema,
} from '../../lib/schemas/profile-schema';
import DeleteAccountButton from '@/components/profile/delete-account-button';
import PasswordActions from '@/components/profile/password-actions';
import { useMutation } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/constants/query-keys';
import toast from 'react-hot-toast';
import { queryClient } from '@/config/query-client-config';

const ProfilePage = () => {
  const { user, setUser, clearUser } = useUserStore();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
    watch,
  } = useForm<ProfileSchema>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      photo: undefined,
    },
  });

  const watchedPhoto = watch('photo');

  const { mutate: updateProfile, isPending } = useMutation({
    mutationFn: (data: ProfileSchema) => userService.updateProfile(data),
    onSuccess: (updatedUser) => {
      setUser(updatedUser);
      toast.success('Profile updated successfully!');
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USER, user?.id] });
    },
    onError: (err: unknown) => {
      console.error(err);
      toast.error('Failed to update profile');
    },
  });

  if (!user) return <div>Please log in to view profile</div>;

  const onSubmit = (data: ProfileSchema) => {
    updateProfile(data);
  };

  const handleLogout = async () => {
    await authService.logout();
    clearUser();
  };

  return (
    <div className="max-w-3xl mx-auto p-6 flex flex-col gap-6">
      <h1 className="text-3xl font-bold">Your Profile</h1>

      {/* Avatar */}
      <Controller
        name="photo"
        control={control}
        render={({ field }) => (
          <div className="flex items-center gap-4">
            <Avatar className="w-20 h-20 border-2 border-blue-400">
              {watchedPhoto ? (
                <AvatarImage
                  src={URL.createObjectURL(watchedPhoto)}
                  alt="Avatar"
                />
              ) : user.photoURL ? (
                <AvatarImage src={user.photoURL} alt={user.firstName!} />
              ) : (
                <AvatarFallback>
                  {`${user.firstName?.[0] ?? '?'}${
                    user.lastName?.[0] ?? '?'
                  }`.toUpperCase()}
                </AvatarFallback>
              )}
            </Avatar>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => field.onChange(e.target.files?.[0])}
            />
          </div>
        )}
      />

      {/* Username */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Label htmlFor="firstName">First Name</Label>
          <Controller
            name="firstName"
            control={control}
            render={({ field }) => (
              <Input {...field} id="firstName" placeholder="First Name" />
            )}
          />
        </div>

        <div className="flex flex-col gap-1">
          <Label htmlFor="lastName">Last Name</Label>
          <Controller
            name="lastName"
            control={control}
            render={({ field }) => (
              <Input {...field} id="lastName" placeholder="Last Name" />
            )}
          />
        </div>
      </div>

      {/* Email (readonly) */}
      <div className="flex flex-col gap-1">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={user.email || ''}
          readOnly
          disabled
        />
      </div>

      {/* Password Interactions */}
      {!user.authMethod.includes('google') && <PasswordActions />}

      {/* Actions */}
      <div className="flex justify-between items-center mt-4">
        <div className="flex gap-4 ">
          <Button
            className="bg-blue-400 hover:bg-blue-600"
            onClick={handleSubmit(onSubmit)}
            disabled={isPending}
          >
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </Button>
          <Button variant="secondary" onClick={handleLogout}>
            Logout
          </Button>
        </div>
        <DeleteAccountButton />
      </div>
    </div>
  );
};

export default ProfilePage;
