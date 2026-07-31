import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { User as UserIcon, Mail, Calendar, Upload, Trash2 } from 'lucide-react';
import { Button, Input, Card } from '@/components/ui';
import { useAuthStore } from '@/store/authStore';
import { getInitials, formatDate } from '@/utils/helpers';

const MAX_AVATAR_BYTES = 1.5 * 1024 * 1024; // ~1.5MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

const isHttpUrl = (value: string) => /^https?:\/\//i.test(value.trim());
const isDataUrl = (value: string) => /^data:image\//i.test(value.trim());
const isUsableAvatar = (value: string) =>
  !!value && (isHttpUrl(value) || isDataUrl(value));

const readFileAsDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.readAsDataURL(file);
  });

export const ProfilePage = () => {
  const { user, updateProfile, isLoading } = useAuthStore();
  const [name, setName] = useState(user?.name || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [avatarBroken, setAvatarBroken] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const previewSrc = isUsableAvatar(avatar) ? avatar : '';

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error('Use JPG, PNG, WEBP, or GIF');
      return;
    }
    if (file.size > MAX_AVATAR_BYTES) {
      toast.error('Image must be under 1.5 MB');
      return;
    }

    try {
      const dataUrl = await readFileAsDataUrl(file);
      setAvatar(dataUrl);
      setAvatarBroken(false);
      toast.success('Photo selected — click Save Changes');
    } catch {
      toast.error('Could not read that image');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      toast.error('Name must be at least 2 characters');
      return;
    }

    const trimmedAvatar = avatar.trim();
    if (trimmedAvatar && !isUsableAvatar(trimmedAvatar)) {
      toast.error(
        'Avatar must be an uploaded image or an http(s) image URL — not a local file path'
      );
      return;
    }

    try {
      await updateProfile({
        name: name.trim(),
        avatar: trimmedAvatar,
      });
      toast.success('Profile updated successfully');
      setIsEditing(false);
      setAvatarBroken(false);
    } catch (error) {
      toast.error((error as Error).message || 'Failed to update profile');
    }
  };

  const displayAvatar = user?.avatar && !avatarBroken ? user.avatar : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto"
    >
      <h1 className="text-2xl sm:text-3xl font-bold text-white mb-8">Profile</h1>

      <Card glass padding="lg">
        <div className="flex flex-col sm:flex-row items-center gap-6 mb-8 pb-8 border-b border-white/10">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-white shrink-0 overflow-hidden">
            {displayAvatar ? (
              <img
                src={displayAvatar}
                alt={user?.name}
                className="w-full h-full object-cover"
                onError={() => setAvatarBroken(true)}
              />
            ) : (
              getInitials(user?.name || 'U')
            )}
          </div>
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-semibold text-white">{user?.name}</h2>
            <p className="text-sm text-gray-400 mt-1">{user?.email}</p>
          </div>
        </div>

        {!isEditing ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <UserIcon size={16} className="text-gray-500" />
              <span className="text-gray-400 w-20">Name</span>
              <span className="text-white">{user?.name}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail size={16} className="text-gray-500" />
              <span className="text-gray-400 w-20">Email</span>
              <span className="text-white">{user?.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Calendar size={16} className="text-gray-500" />
              <span className="text-gray-400 w-20">Joined</span>
              <span className="text-white">
                {user?.createdAt ? formatDate(user.createdAt) : '—'}
              </span>
            </div>
            <div className="pt-4">
              <Button
                onClick={() => {
                  setName(user?.name || '');
                  setAvatar(user?.avatar || '');
                  setAvatarBroken(false);
                  setIsEditing(true);
                }}
                variant="outline"
              >
                Edit Profile
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />

            <div className="w-full space-y-2">
              <label className="block text-sm font-medium text-gray-300">
                Profile Photo
              </label>
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xl font-bold text-white shrink-0 overflow-hidden border border-white/10">
                  {previewSrc ? (
                    <img
                      src={previewSrc}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    getInitials(name || user?.name || 'U')
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload size={14} />
                    Upload Photo
                  </Button>
                  {avatar && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setAvatar('')}
                    >
                      <Trash2 size={14} />
                      Remove
                    </Button>
                  )}
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Upload a photo from your computer (JPG/PNG/WEBP/GIF, max 1.5 MB).
                Local file paths like C:\… will not work.
              </p>
            </div>

            <Input
              label="Or paste image URL"
              value={isDataUrl(avatar) ? '' : avatar}
              onChange={(e) => {
                setAvatar(e.target.value);
                setAvatarBroken(false);
              }}
              placeholder="https://example.com/avatar.jpg"
              hint="Optional: only https:// links work — not Windows paths"
            />

            <Input
              label="Email"
              value={user?.email || ''}
              disabled
              hint="Email cannot be changed"
            />
            <div className="flex gap-3">
              <Button type="submit" isLoading={isLoading}>
                Save Changes
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setIsEditing(false);
                  setName(user?.name || '');
                  setAvatar(user?.avatar || '');
                  setAvatarBroken(false);
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </Card>
    </motion.div>
  );
};
