// TiketQ Application Types

export interface BookerData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

export interface TravelerData {
  title: 'Mr' | 'Mrs' | 'Ms' | 'Dr';
  firstName: string;
  lastName: string;
  dateOfBirth: {
    day: string;
    month: string;
    year: string;
  };
  email: string;
}

export interface FlightDetails {
  orderNumber: string;
  date: string;
  route: string;
  passengerName: string;
  passengerType: string;
}

export interface PriceBreakdown {
  totalPrice: number;
  flightTicket: number;
  travelInsurance: number;
  serviceFee?: number;
}

export interface PaymentMethod {
  type: 'bank-transfer' | 'dana' | 'qris';
  selectedBank?: 'BCA' | 'Mandiri' | 'BNI';
  transactionId?: string;
  orderId?: string;
  paymentStatus?: 'pending' | 'success' | 'failed' | 'expired';
}

export type StepType = 'data-pemesanan' | 'review' | 'pembayaran-1' | 'pembayaran-2' | 'pembayaran-3' | 'pembayaran-6';

export interface AppState {
  currentStep: StepType;
  bookerData: BookerData;
  travelerData: TravelerData;
  flightDetails: FlightDetails;
  priceBreakdown: PriceBreakdown;
  paymentMethod: PaymentMethod;
  paymentVerified: boolean;
  paymentResponse?: any; // Store the Midtrans payment response
}

export interface NavigationStep {
  id: StepType;
  label: string;
  isActive: boolean;
  isCompleted: boolean;
}

// Orders Management Types

export interface Flight {
  flight_number: string;
  departure_airport: string;
  arrival_airport: string;
  departure_time: string;
  arrival_time: string;
  price: number;
  airline: string;
  duration: string;
  stops: number;
}

export interface Order {
  id: number;
  order_number: string;
  email?: string;
  status: string;
  service_type: string;
  total_amount: number;
  created_at: string;
  updated_at: string;
  flights: Flight[];
  metadata?: Record<string, any>;
}

export interface OrdersResponse {
  items: Order[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

export interface OrderFilters {
  status?: string;
  service_type?: string;
  email?: string;
  order_number?: string;
}

export interface PaginationParams {
  skip?: number;
  limit?: number;
}
