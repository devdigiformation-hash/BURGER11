export interface RiderLocationUpdate {
  riderId: string;
  latitude: number;
  longitude: number;
  status?: RiderStatus;
  currentOrderId?: string;
}