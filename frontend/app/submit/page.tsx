import { AuthGuard } from '@/components/AuthGuard';
import { Navbar } from '@/components/Navbar';
import { TripForm } from '@/components/TripForm';

export default function SubmitPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen">
        <Navbar />
        
        <div className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <TripForm mode="create" />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}