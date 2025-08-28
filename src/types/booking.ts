export interface BookingData {
  // Data Pemesan
  customerFirstName: string;
  customerLastName: string;
  customerPhone: string;
  customerEmail: string;
  
  // Data Traveler
  travelerTitle: string;
  travelerFirstName: string;
  travelerLastName: string;
  travelerBirthDate: string;
  travelerEmail: string;
}

export interface PriceData {
  ticketPrice: number;
  insurance: number;
  serviceFee: number;
  total: number;
}

export type PaymentMethod = 'bank' | 'dana';

export interface FlightData {
  departure: {
    city: string;
    airport: string;
    code: string;
    time: string;
    date: string;
  };
  arrival: {
    city: string;
    airport: string;
    code: string;
    time: string;
    date: string;
  };
  airline: string;
  flightNumber: string;
  class: string;
  duration: string;
}

export interface BookingFlowProps {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  bookingData: BookingData;
  setBookingData: (data: BookingData) => void;
  selectedBank: string;
  setSelectedBank: (bank: string) => void;
  paymentMethod: PaymentMethod;
  setPaymentMethod: (method: PaymentMethod) => void;
  priceData: PriceData;
}

export interface StepProps {
  onNext: () => void;
  onPrevious?: () => void;
  bookingData: BookingData;
  setBookingData: (data: BookingData) => void;
  priceData: PriceData;
}