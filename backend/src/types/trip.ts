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

export interface TripsQuery {
  page?: number;
  limit?: number;
  destination?: string;
  minBudget?: number;
  maxBudget?: number;
}