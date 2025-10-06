import { useState } from 'react';
import { useUserStore } from '@/lib/store/user-store';
import { authService } from '@/services/auth-service';
import { Button } from '@/components/ui/button';
import { userService } from '@/services/user-service';

const ProfilePage = () => {
  const { user, setUser, clearUser } = useUserStore();
  const [name, setName] = useState(user?.username || '');
  const [photo, setPhoto] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  if (!user) return <div>Please log in to view profile</div>;

  const handleSave = async () => {
    setIsSaving(true);

    const updatedUser = await userService.updateProfile({
      username: name,
      photo,
    });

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
      <div className="flex items-center gap-4">
        {user.photoURL ? (
          <img
            src={user.photoURL}
            alt="Avatar"
            className="w-20 h-20 rounded-full border-2 border-blue-400"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-blue-400 text-white flex items-center justify-center font-semibold">
            {name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .toUpperCase()}
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPhoto(e.target.files?.[0] || null)}
        />
      </div>

      {/* Name / Username */}
      <div className="flex flex-col gap-1">
        <label className="font-semibold">Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded p-2"
        />
      </div>

      {/* Email (readonly) */}
      <div className="flex flex-col gap-1">
        <label className="font-semibold">Email</label>
        <input
          type="email"
          value={user.email || ''}
          readOnly
          className="border rounded p-2 bg-gray-100"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-4 mt-4">
        <Button onClick={handleSave} disabled={isSaving}>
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
