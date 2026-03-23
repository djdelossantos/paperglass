import { ReactNode } from 'react';
import paperGlassMark from '../../assets/paper-glass-mark.svg';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="mb-8">
            <div className="mb-4 flex justify-center">
              <img src={paperGlassMark} alt="Paper/Glass logo" className="h-14 w-14 rounded-2xl shadow-sm" />
            </div>
            <h1 className="mb-2">
              {title.startsWith('Sign in to') ? (
                <div className="flex flex-col items-center text-center">
                  <span className="text-sm text-gray-600 mb-0">Sign in to</span>
                  <span className="text-3xl font-semibold text-gray-900">{title.replace('Sign in to ', '')}</span>
                </div>
              ) : (
                <span className="text-2xl font-semibold text-gray-900">{title}</span>
              )}
            </h1>
            {subtitle && (
              <p className="text-sm text-gray-600 text-center">{subtitle}</p>
            )}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
