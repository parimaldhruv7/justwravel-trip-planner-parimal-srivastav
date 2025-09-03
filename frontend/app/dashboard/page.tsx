'use client';

import { useState, useEffect, useCallback } from 'react';
import { AuthGuard } from '@/components/AuthGuard';
import { Navbar } from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TripCard } from '@/components/TripCard';
import { SearchFilters, FilterState } from '@/components/SearchFilters';
import { useToast } from '@/hooks/use-toast';
import { 
  Loader2, 
  MapPin, 
  Calendar, 
  DollarSign,
  ChevronLeft,
  ChevronRight,
  
  Plus
} from 'lucide-react';
import { TripPlan, TripsResponse } from '@/types/trip';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DashboardPage() {
  const { toast } = useToast();
  const [trips, setTrips] = useState<TripPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalTrips, setTotalTrips] = useState(0);
  const [filters, setFilters] = useState<FilterState>({
    destination: '',
    minBudget: '',
    maxBudget: '',
  });

  const fetchTrips = useCallback(async (page: number, currentFilters: FilterState) => {
    try {
      setLoading(true);
      
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '9',
      });

      if (currentFilters.destination) {
        params.append('destination', currentFilters.destination);
      }
      if (currentFilters.minBudget) {
        params.append('minBudget', currentFilters.minBudget);
      }
      if (currentFilters.maxBudget) {
        params.append('maxBudget', currentFilters.maxBudget);
      }

      const response = await fetch(`http://localhost:3001/api/trips?${params}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch trips');
      }

      const data: TripsResponse = await response.json();
      setTrips(data.trips);
      setCurrentPage(data.pagination.page);
      setTotalPages(data.pagination.totalPages);
      setTotalTrips(data.pagination.total);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load trips. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchTrips(1, filters);
    setCurrentPage(1);
  }, [filters, fetchTrips]);

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handlePageChange = (page: number) => {
    fetchTrips(page, filters);
  };

  const getTotalBudget = () => {
    return trips.reduce((total, trip) => total + trip.budget, 0);
  };

  const getTotalDays = () => {
    return trips.reduce((total, trip) => total + trip.days, 0);
  };

  const getUniqueDestinations = () => {
    return new Set(trips.map(trip => trip.destination)).size;
  };

  return (
    <AuthGuard>
      <div className="min-h-screen">
        <Navbar />
        
        <div className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Trip Dashboard</h1>
              <p className="text-gray-600">Manage and view all your trip plans</p>
            </div>

            {/* Stats Overview */}
            {!loading && trips.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-blue-100 rounded-full">
                        <MapPin className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Destinations</p>
                        <p className="text-2xl font-bold text-gray-900">{getUniqueDestinations()}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-green-100 rounded-full">
                        <Calendar className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total Days</p>
                        <p className="text-2xl font-bold text-gray-900">{getTotalDays()}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-amber-100 rounded-full">
                        <DollarSign className="w-6 h-6 text-amber-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total Budget</p>
                        <p className="text-2xl font-bold text-gray-900">
                          ${getTotalBudget().toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Search and Filters */}
            <SearchFilters onFiltersChange={handleFiltersChange} />

            {/* Content */}
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                <span className="ml-2 text-gray-600">Loading trips...</span>
              </div>
            ) : trips.length === 0 ? (
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-center text-gray-600">No Trips Found</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-gray-500">
                    {Object.values(filters).some(f => f !== '') 
                      ? "No trips match your current filters. Try adjusting your search criteria."
                      : "You haven't created any trips yet. Start planning your next adventure!"
                    }
                  </p>
                  <Button asChild>
                    <Link href="/submit">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Your First Trip
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <>
                {/* Trips Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {trips.map((trip) => (
                    <TripCard key={trip._id} trip={trip} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center space-x-4">
                    <Button
                      variant="outline"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>
                    
                    <span className="text-gray-600">
                      Page {currentPage} of {totalPages} ({totalTrips} total trips)
                    </span>
                    
                    <Button
                      variant="outline"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Next
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}