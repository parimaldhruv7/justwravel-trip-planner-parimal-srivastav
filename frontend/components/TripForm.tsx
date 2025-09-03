'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Save } from 'lucide-react';
import { TripPlan } from '@/types/trip';

interface TripFormProps {
  trip?: TripPlan;
  mode: 'create' | 'edit';
}

export function TripForm({ trip, mode }: TripFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: trip?.title || '',
    destination: trip?.destination || '',
    days: trip?.days || '',
    budget: trip?.budget || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }

    if (!formData.destination.trim()) {
      newErrors.destination = 'Destination is required';
    } else if (formData.destination.length > 100) {
      newErrors.destination = 'Destination must be less than 100 characters';
    }

    const days = parseInt(formData.days as string);
    if (!formData.days || isNaN(days) || days < 1) {
      newErrors.days = 'Days must be at least 1';
    } else if (days > 365) {
      newErrors.days = 'Days cannot exceed 365';
    }

    const budget = parseFloat(formData.budget as string);
    if (!formData.budget || isNaN(budget) || budget < 0) {
      newErrors.budget = 'Budget must be a positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const url = mode === 'create' 
        ? 'http://localhost:3001/api/trips'
        : `http://localhost:3001/api/trips/${trip?._id}`;

      const method = mode === 'create' ? 'POST' : 'PUT';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: formData.title.trim(),
          destination: formData.destination.trim(),
          days: parseInt(formData.days as string),
          budget: parseFloat(formData.budget as string),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to save trip');
      }

      toast({
        title: mode === 'create' ? 'Trip Created!' : 'Trip Updated!',
        description: `Your trip to ${formData.destination} has been ${mode === 'create' ? 'created' : 'updated'} successfully.`,
      });

      router.push('/dashboard');
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Something went wrong',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <Card className="max-w-2xl mx-auto shadow-lg border-0">
      <CardHeader className="text-center pb-8">
        <CardTitle className="text-2xl font-bold text-gray-900">
          {mode === 'create' ? 'Plan Your Next Trip' : 'Edit Trip Plan'}
        </CardTitle>
        <p className="text-gray-600 mt-2">
          {mode === 'create' 
            ? 'Fill in the details below to create your trip plan'
            : 'Update your trip details below'
          }
        </p>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-medium text-gray-700">
              Trip Title *
            </Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              placeholder="e.g., Summer Vacation to Paris"
              className={`transition-all ${errors.title ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'}`}
            />
            {errors.title && (
              <p className="text-sm text-red-600">{errors.title}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="destination" className="text-sm font-medium text-gray-700">
              Destination *
            </Label>
            <Input
              id="destination"
              value={formData.destination}
              onChange={(e) => handleInputChange('destination', e.target.value)}
              placeholder="e.g., Paris, France"
              className={`transition-all ${errors.destination ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'}`}
            />
            {errors.destination && (
              <p className="text-sm text-red-600">{errors.destination}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="days" className="text-sm font-medium text-gray-700">
                Number of Days *
              </Label>
              <Input
                id="days"
                type="number"
                value={formData.days}
                onChange={(e) => handleInputChange('days', e.target.value)}
                placeholder="7"
                min="1"
                max="365"
                className={`transition-all ${errors.days ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'}`}
              />
              {errors.days && (
                <p className="text-sm text-red-600">{errors.days}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="budget" className="text-sm font-medium text-gray-700">
                Budget (USD) *
              </Label>
              <Input
                id="budget"
                type="number"
                value={formData.budget}
                onChange={(e) => handleInputChange('budget', e.target.value)}
                placeholder="2000"
                min="0"
                step="0.01"
                className={`transition-all ${errors.budget ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'}`}
              />
              {errors.budget && (
                <p className="text-sm text-red-600">{errors.budget}</p>
              )}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push('/dashboard')}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {mode === 'create' ? 'Creating...' : 'Updating...'}
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {mode === 'create' ? 'Create Trip' : 'Update Trip'}
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}