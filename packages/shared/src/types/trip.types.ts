export interface Trip {
  id: number;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: 'planned' | 'ongoing' | 'completed';
  coverImage?: string;
  userId: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTripDto {
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
}

export interface TripListResponse {
  trips: Trip[];
  total: number;
  page: number;
  limit: number;
}

