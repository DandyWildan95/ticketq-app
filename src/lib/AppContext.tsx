'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, StepType, BookerData, TravelerData, FlightDetails, PriceBreakdown, PaymentMethod } from '@/types';

// Initial state
const initialState: AppState = {
  currentStep: 'data-pemesanan',
  bookerData: {
    firstName: '',
    lastName: '',
    phone: '',
    email: ''
  },
  travelerData: {
    title: 'Mr',
    firstName: '',
    lastName: '',
    dateOfBirth: {
      day: '',
      month: '',
      year: ''
    },
    email: ''
  },
  flightDetails: {
    orderNumber: '00001',
    date: '14 August 2023',
    route: 'Batam (BTH) - Jakarta (CGK)',
    passengerName: 'Mr. Asrul Sani',
    passengerType: 'Adult'
  },
  priceBreakdown: {
    totalPrice: 1818000,
    flightTicket: 1731000,
    travelInsurance: 87000,
    serviceFee: 10000
  },
  paymentMethod: {
    type: 'bank-transfer'
  },
  paymentVerified: false
};

// Action types
type AppAction =
  | { type: 'SET_CURRENT_STEP'; payload: StepType }
  | { type: 'UPDATE_BOOKER_DATA'; payload: Partial<BookerData> }
  | { type: 'UPDATE_TRAVELER_DATA'; payload: Partial<TravelerData> }
  | { type: 'UPDATE_PAYMENT_METHOD'; payload: PaymentMethod }
  | { type: 'SET_PAYMENT_VERIFIED'; payload: boolean }
  | { type: 'SET_PAYMENT_RESPONSE'; payload: any }
  | { type: 'RESET_FORM' };

// Reducer function
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_CURRENT_STEP':
      return { ...state, currentStep: action.payload };
    
    case 'UPDATE_BOOKER_DATA':
      return {
        ...state,
        bookerData: { ...state.bookerData, ...action.payload }
      };
    
    case 'UPDATE_TRAVELER_DATA':
      return {
        ...state,
        travelerData: { ...state.travelerData, ...action.payload }
      };
    
    case 'UPDATE_PAYMENT_METHOD':
      return { 
        ...state, 
        paymentMethod: { 
          ...state.paymentMethod, 
          ...action.payload 
        } 
      };
    
    case 'SET_PAYMENT_VERIFIED':
      return { ...state, paymentVerified: action.payload };
    
    case 'SET_PAYMENT_RESPONSE':
      return { ...state, paymentResponse: action.payload };
    
    case 'RESET_FORM':
      return initialState;
    
    default:
      return state;
  }
}

// Context
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

// Provider component
export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook to use the context
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
