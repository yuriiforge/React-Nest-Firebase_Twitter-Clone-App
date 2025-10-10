import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PasswordInput } from '@/components/ui/password-input';
import { Link, useNavigate } from 'react-router';
import { ROUTES } from '@/lib/constants/routes';
import AuthLayout from '@/components/auth/auth-layout';
import { loginSchema, type LoginSchema } from '../../lib/schemas/login-schema';
import { authService } from '@/services/auth-service';
import { useUserStore } from '@/lib/store/user-store';
import { handleAppError } from '@/lib/utils/handleAppError';
import toast from 'react-hot-toast';
import ResetPasswordModal from '@/components/auth/reset-password';
import { useMutation } from '@tanstack/react-query';

const LoginPage = () => {
  const navigate = useNavigate();
  const { setUser } = useUserStore();
  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const loginMutation = useMutation({
    mutationFn: (data: LoginSchema) => authService.login(data),
    onSuccess: (user) => {
      setUser(user);
      toast.success(`Welcome back, ${user.firstName}!`);
      navigate(ROUTES.FEED);
    },
    onError: (err: unknown) => {
      handleAppError(err);
    },
  });

  const onSubmit = (data: LoginSchema) => {
    loginMutation.mutate(data);
  };

  return (
    <AuthLayout title="Log In">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Email */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    placeholder="you@example.com"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Password */}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <PasswordInput {...field} placeholder="********" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="text-right mt-1">
            <ResetPasswordModal />
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? 'Logging in...' : 'Log in'}
          </Button>
        </form>
      </Form>

      <p className="text-sm text-center text-gray-400">
        Don’t have an account?{' '}
        <Link to={ROUTES.REGISTER} className="text-blue-400 hover:underline">
          Sign up
        </Link>
      </p>

      {/* Divider */}
      <div className="flex items-center gap-2">
        <div className="h-px flex-1 bg-gray-700" />
        <span className="text-xs text-gray-400">OR</span>
        <div className="h-px flex-1 bg-gray-700" />
      </div>
    </AuthLayout>
  );
};

export default LoginPage;
