'use client';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Calendar, DollarSign, Edit } from 'lucide-react';
import { TripPlan } from '@/types/trip';
import { useRouter } from 'next/navigation';

interface TripCardProps {
  trip: TripPlan;
}

export function TripCard({ trip }: TripCardProps) {
  const router = useRouter();

  const handleEdit = () => {
    router.push(`/edit/${trip._id}`);
  };

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatBudget = (budget: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(budget);
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-200 border-0 shadow-sm hover:shadow-blue-100/50 hover:-translate-y-1">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
            {trip.title}
          </CardTitle>
          <Badge variant="secondary" className="text-xs font-medium">
            {formatDate(trip.createdAt)}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-gray-600">
          <MapPin className="w-4 h-4 text-blue-500" />
          <span className="font-medium">{trip.destination}</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="w-4 h-4 text-green-500" />
            <span className="text-sm">
              {trip.days} {trip.days === 1 ? 'day' : 'days'}
            </span>
          </div>
          
          <div className="flex items-center gap-2 text-gray-600">
            <DollarSign className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-semibold text-gray-900">
              {formatBudget(trip.budget)}
            </span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="pt-4 border-t border-gray-100">
        <Button
          onClick={handleEdit}
          variant="outline"
          size="sm"
          className="w-full group-hover:bg-blue-50 group-hover:border-blue-200 group-hover:text-blue-700 transition-all"
        >
          <Edit className="w-4 h-4 mr-2" />
          Edit Trip
        </Button>
      </CardFooter>
    </Card>
  );
}