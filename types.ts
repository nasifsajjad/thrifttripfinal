
export interface TripPlan {
  destination: string;
  country: string;
  currency: string;
  departureDate: string;
  returnDate: string;
  flightPrice: number;
  flightBookingUrl: string;
  hotelName: string;
  hotelPrice: number;
  hotelBookingUrl: string;
  sightseeingCost: number;
  foodCost: number;
  itinerary: ItineraryDay[];
  summary: string;
  totalCost: number;
}

export interface ItineraryDay {
  day: number;
  activities: string[];
}

export interface SearchParams {
  origin: string;
  startDate: string;
  endDate: string;
  stayDays: number;
  passengers: number;
}

export interface LocationData {
  city: string;
  country: string;
  currency: string;
}
