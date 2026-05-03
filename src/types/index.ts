// src/types/index.ts

export interface Train {
  train_number: string;
  train_name: string;
  from_station_code: string;
  from_station_name: string;
  to_station_code: string;
  to_station_name: string;
  departure_time: string;
  arrival_time: string;
  duration: string;
  runs_on: string[]; // ["Mon", "Wed", "Fri"]
}

export interface SearchTrainsResponse {
  trains: Train[];
  total: number;
}

export interface Passenger {
  booking_status: string;
  current_status: string;
}

export interface PNRData {
  train_name: string;
  train_number: string;
  from_station: string;
  to_station: string;
  journey_date: string;
  passengers: Passenger[];
}

export interface PNRResponse {
  data: PNRData;
}

export interface LiveStation {
  station_name: string;
  station_code: string;
  arrival_time: string;
  departure_time: string;
  delay: number;
}

export interface LiveStatusData {
  train_name: string;
  train_number: string;
  current_station_name: string;
  current_station_code: string;
  delay: number;
  route: LiveStation[];
}

export interface LiveStatusResponse {
  data: LiveStatusData;
}

export interface SeatAvailability {
  status: string;        // e.g. AVAILABLE 45 / WL 10 / RAC 5
  date: string;
}

export interface SeatAvailabilityData {
  train_number: string;
  train_name: string;
  class_type: string;
  from_station: string;
  to_station: string;
  availability: SeatAvailability[];
}

export interface SeatAvailabilityResponse {
  data: SeatAvailabilityData;
}

export interface FareClass {
  class_type: string;
  fare: number;
}

export interface FareData {
  train_name: string;
  train_number: string;
  from_station: string;
  to_station: string;
  fare: FareClass[];
}

export interface FareResponse {
  data: FareData;
}