export interface TripPlan {
  _id?: string;
  title: string;
  destination: string;
  days: number;
  budget: number;
  createdAt: Date;
  updatedAt?: Date;
}

export interface CreateTripRequest {
  title: string;
  destination: string;
  days: number;
  budget: number;
}

export interface UpdateTripRequest {
  title?: string;
  destination?: string;
  days?: number;
  budget?: number;
}

export interface TripsResponse {
  trips: TripPlan[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}