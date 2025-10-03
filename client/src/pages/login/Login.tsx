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
import { FcGoogle } from 'react-icons/fc';
import { PasswordInput } from '@/components/ui/password-input';
import { Link } from 'react-router';
import { ROUTES } from '@/lib/constants/routes';
import AuthLayout from '@/components/auth/auth-layout';
import { loginSchema, type LoginSchema } from './login-schema';

const LoginPage = () => {
  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: LoginSchema) => {
    console.log('Login data:', data);
  };

  const handleGoogleAuth = () => {
    console.log('Google login...');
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

          <Button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600"
          >
            Log In
          </Button>
        </form>
      </Form>

      {/* Divider */}
      <div className="flex items-center gap-2">
        <div className="h-px flex-1 bg-gray-700" />
        <span className="text-xs text-gray-400">OR</span>
        <div className="h-px flex-1 bg-gray-700" />
      </div>

      {/* Google Button */}
      <Button
        type="button"
        variant="outline"
        className="w-full flex items-center justify-center gap-2 bg-gray-600 border-gray-700 text-white hover:bg-gray-700"
        onClick={handleGoogleAuth}
      >
        <FcGoogle className="h-5 w-5" /> Log in with Google
      </Button>

      <p className="text-sm text-center text-gray-400">
        Don’t have an account?{' '}
        <Link to={ROUTES.REGISTER} className="text-blue-400 hover:underline">
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
};

export default LoginPage;
