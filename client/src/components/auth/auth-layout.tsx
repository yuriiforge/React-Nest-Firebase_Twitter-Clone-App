import { type ReactNode } from 'react';
import CustomSignupOptions from './custom-signup-options';

interface AuthLayoutProps {
  title: string;
  children: ReactNode;
}

const AuthLayout = ({ title, children }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="w-full max-w-md space-y-6 rounded-2xl border border-gray-700 p-6 shadow-2xl bg-gray-800 text-white">
        <h1 className="text-2xl font-bold text-center text-blue-400">
          {title}
        </h1>
        {children}

        <CustomSignupOptions />
      </div>
    </div>
  );
};

export default AuthLayout;
