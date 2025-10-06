import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FcGoogle } from 'react-icons/fc';
import { PasswordInput } from '@/components/ui/password-input';
import { Link, useNavigate } from 'react-router';
import { ROUTES } from '@/lib/constants/routes';
import AuthLayout from '@/components/auth/auth-layout';
import { registerSchema, type RegisterSchema } from './register-schema';
import ImagePicker from '@/components/ui/image-picker';
import { authService } from '@/services/auth-service';
import { useUserStore } from '@/lib/store/user-store';

const RegisterPage = () => {
  const { setUser } = useUserStore();
  const navigate = useNavigate();
  const form = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: '',
      email: '',
      avatar: undefined,
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: RegisterSchema) => {
    const user = await authService.register(data);
    setUser(user);
    navigate(ROUTES.FEED);
  };

  const onGoogleAuth = async () => {
    const user = await authService.loginWithGoogle();
    setUser(user);
    navigate(ROUTES.FEED);
  };

  return (
    <AuthLayout title="Create account">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-300">Username</FormLabel>
                <FormControl>
                  <Input
                    className="bg-gray-900 border-gray-700 text-white focus:border-blue-400 focus:ring-blue-400"
                    placeholder="johndoe"
                    {...field}
                  />
                </FormControl>
                <FormDescription className="text-gray-500">
                  This will be your public display name.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-300">Email</FormLabel>
                <FormControl>
                  <Input
                    placeholder="you@example.com"
                    type="email"
                    {...field}
                    className="bg-gray-900 border-gray-700 text-white focus:border-blue-400 focus:ring-blue-400"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="avatar"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-300">Profile Picture</FormLabel>
                <FormControl>
                  <ImagePicker onImageChange={field.onChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-300">Password</FormLabel>
                <FormControl>
                  <PasswordInput
                    placeholder="********"
                    {...field}
                    className="bg-gray-900 border-gray-700 text-white focus:border-blue-400 focus:ring-blue-400"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-300">
                  Confirm Password
                </FormLabel>
                <FormControl>
                  <PasswordInput
                    placeholder="********"
                    {...field}
                    className="bg-gray-900 border-gray-700 text-white focus:border-blue-400 focus:ring-blue-400"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white"
          >
            Sign Up
          </Button>
        </form>
      </Form>

      <div className="flex items-center gap-2">
        <div className="h-px flex-1 bg-gray-700" />
        <span className="text-xs text-gray-400">OR</span>
        <div className="h-px flex-1 bg-gray-700" />
      </div>

      <Button
        type="button"
        variant="outline"
        className="w-full flex items-center justify-center gap-2 bg-gray-600 border-gray-700 text-white hover:bg-gray-700"
        onClick={onGoogleAuth}
      >
        <FcGoogle className="h-5 w-5" />
        Sign up with Google
      </Button>

      <p className="text-sm text-center text-gray-400">
        Already have an account?{' '}
        <Link
          to={ROUTES.LOGIN}
          className="text-blue-400 hover:underline hover:text-blue-300"
        >
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default RegisterPage;
