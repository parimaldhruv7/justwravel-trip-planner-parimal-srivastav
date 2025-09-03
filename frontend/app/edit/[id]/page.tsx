'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AuthGuard } from '@/components/AuthGuard';
import { Navbar } from '@/components/Navbar';
import { TripForm } from '@/components/TripForm';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { TripPlan } from '@/types/trip';

export default function EditTripPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const [trip, setTrip] = useState<TripPlan | null>(null);
  const [loading, setLoading] = useState(true);
  
  const tripId = params.id as string;

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const response = await fetch(`http://localhost:3001/api/trips/${tripId}`);
        
        if (!response.ok) {
          if (response.status === 404) {
            toast({
              title: 'Trip Not Found',
              description: 'The trip you are looking for does not exist.',
              variant: 'destructive',
            });
            router.push('/dashboard');
            return;
          }
          throw new Error('Failed to fetch trip');
        }

        const tripData = await response.json();
        setTrip(tripData);
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Failed to load trip details. Please try again.',
          variant: 'destructive',
        });
        router.push('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    if (tripId) {
      fetchTrip();
    }
  }, [tripId, toast, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto" />
          <p className="text-gray-600">Loading trip details...</p>
        </div>
      </div>
    );
  }

  if (!trip) {
    return null; // This case is handled by the useEffect above
  }

  return (
    <AuthGuard>
      <div className="min-h-screen">
        <Navbar />
        
        <div className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Edit Trip</h1>
              <p className="text-gray-600">Update your trip details below</p>
            </div>
            
            <TripForm trip={trip} mode="edit" />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}