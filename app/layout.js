import AuthButtons from './components/AuthButtons';
import './globals.css';
import { ClerkProvider, SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs';

export const metadata = {
  title: 'AI Story Dashboard'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ClerkProvider>
             <SignedOut>
              <SignInButton />
              <SignUpButton>
                <button className="bg-[#6c47ff] text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                  Sign Up
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
                   
                    
          <div className="min-h-screen bg-gray-50">
            <main className="max-w-4xl mx-auto p-6">
              {children}
            </main>
          </div>
        </ClerkProvider>
      </body>
    </html>
  );
}
