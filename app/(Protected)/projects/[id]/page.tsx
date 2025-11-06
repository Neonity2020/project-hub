import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import Header from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectDetailClient from './Client';

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Suspense fallback={<div className="h-16 border-b border-slate-200 bg-white" />}> 
        <Header />
      </Suspense>
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense
          fallback={(
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <Skeleton className="h-6 w-48" />
                  <Skeleton className="h-6 w-16 rounded-full" />
                </div>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-2/3 mb-6" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-4 w-56" />
                  <Skeleton className="h-4 w-48" />
                </div>
              </div>
            </div>
          )}
        >
          <ProjectDetailClient />
        </Suspense>
      </main>
      <Suspense fallback={<div className="h-24 border-t border-slate-200 bg-white" />}> 
        <Footer />
      </Suspense>
    </div>
  );
}


