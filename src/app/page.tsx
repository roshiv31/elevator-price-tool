import { Suspense } from 'react';
import SearchPage from '../components/SearchPage';

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      {/* Sleek Black Header - No border */}
      <header className="sticky top-0 z-50 bg-black">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-center h-20">
            {/* Single Logo - Centered */}
            <img
              src="/logo-white.png"
              alt="Approved Group International"
              className="h-12 w-auto max-w-[300px]"
            />
          </div>
        </div>
      </header>

      {/* Main Content - Black Background */}
      <main className="bg-black">
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center">
            <div className="w-20 h-20 border-4 border-orange-custom/30 border-t-orange-custom rounded-full animate-spin"></div>
          </div>
        }>
          <SearchPage />
        </Suspense>
      </main>

      {/* Footer */}
      <footer className="bg-black py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-500 text-sm">
            © 2025 Approved Group International. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
