import { useState } from 'react';
import { useUserStore } from '@/lib/store/user-store';
import { authService } from '@/services/auth-service';
import { Button } from '@/components/ui/button';
import { userService } from '@/services/user-service';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { profileSchema, type ProfileSchema } from './profile-schema';
import { splitUsername } from '@/lib/utils/splitUsername';

const ProfilePage = () => {
  const { user, setUser, clearUser } = useUserStore();
  const [isSaving, setIsSaving] = useState(false);

  const [firstName, lastName] = splitUsername(user?.username as string);

  const { handleSubmit, control, watch } = useForm<ProfileSchema>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName,
      lastName,
      photo: undefined,
    },
  });

  const watchedPhoto = watch('photo');

  if (!user) return <div>Please log in to view profile</div>;

  const onSubmit = async (data: ProfileSchema) => {
    setIsSaving(true);
    const updatedUser = await userService.updateProfile(data);
    setUser(updatedUser);
    setIsSaving(false);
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
                <AvatarImage src={user.photoURL} alt={user.username!} />
              ) : (
                <AvatarFallback>
                  {user
                    .username!.split(' ')
                    .map((n) => n[0])
                    .join('')
                    .toUpperCase()}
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

      {/* Actions */}
      <div className="flex gap-4 mt-4">
        <Button
          className="bg-blue-400 hover:bg-blue-600 "
          onClick={handleSubmit(onSubmit)}
          disabled={isSaving}
        >
          {isSaving ? 'Saving...' : 'Save Changes'}
        </Button>
        <Button variant="secondary" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </div>
  );
};

export default ProfilePage;
