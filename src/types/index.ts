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
  type: 'bank-transfer' | 'dana';
  selectedBank?: 'BCA' | 'Mandiri' | 'BNI';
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
}

export interface NavigationStep {
  id: StepType;
  label: string;
  isActive: boolean;
  isCompleted: boolean;
}
