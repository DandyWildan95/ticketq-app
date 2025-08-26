import { useAppContext } from './AppContext';
import { StepType } from '@/types';

export function useStepNavigation() {
  const { state, dispatch } = useAppContext();

  const steps: StepType[] = [
    'data-pemesanan',
    'review',
    'pembayaran-1',
    'pembayaran-2',
    'pembayaran-3',
    'pembayaran-6'
  ];

  const currentStepIndex = steps.indexOf(state.currentStep);

  const goToStep = (step: StepType) => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: step });
  };

  const goToNextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      const nextStep = steps[currentStepIndex + 1];
      // Handle the jump from pembayaran-3 to pembayaran-6
      if (nextStep === 'pembayaran-6') {
        goToStep('pembayaran-6');
      } else {
        goToStep(nextStep);
      }
    }
  };

  const goToPreviousStep = () => {
    if (currentStepIndex > 0) {
      const prevStep = steps[currentStepIndex - 1];
      // Handle the jump back from pembayaran-6
      if (state.currentStep === 'pembayaran-6' && prevStep === 'pembayaran-3') {
        goToStep('pembayaran-3');
      } else {
        goToStep(prevStep);
      }
    }
  };

  const canProceedToNext = (): boolean => {
    switch (state.currentStep) {
      case 'data-pemesanan':
        return validateBookerData() && validateTravelerData();
      case 'review':
        return true; // Can always proceed from review
      case 'pembayaran-1':
        return !!(state.paymentMethod.type && state.paymentMethod.selectedBank);
      case 'pembayaran-2':
        return true; // Can always proceed from payment details
      case 'pembayaran-3':
        return state.paymentVerified;
      case 'pembayaran-6':
        return true; // Final step
      default:
        return false;
    }
  };

  const validateBookerData = (): boolean => {
    const { firstName, lastName, phone, email } = state.bookerData;
    return !!(firstName && lastName && validatePhone(phone) && validateEmail(email));
  };

  const validateTravelerData = (): boolean => {
    const { firstName, lastName, dateOfBirth, email } = state.travelerData;
    return !!(
      firstName && 
      lastName && 
      validateDateOfBirth(dateOfBirth) && 
      validateEmail(email)
    );
  };

  const validatePhone = (phone: string): boolean => {
    // Phone must be numbers only and at least 10 digits
    return /^[0-9]{10,15}$/.test(phone);
  };

  const validateEmail = (email: string): boolean => {
    // Basic email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  const validateDateOfBirth = (dateOfBirth: { day: string; month: string; year: string }): boolean => {
    const { day, month, year } = dateOfBirth;
    
    // Check if all fields are filled
    if (!day || !month || !year) return false;
    
    // Check if they are numbers
    if (!/^\d+$/.test(day) || !/^\d+$/.test(month) || !/^\d+$/.test(year)) return false;
    
    // Check ranges
    const dayNum = parseInt(day);
    const monthNum = parseInt(month);
    const yearNum = parseInt(year);
    
    if (dayNum < 1 || dayNum > 31) return false;
    if (monthNum < 1 || monthNum > 12) return false;
    if (yearNum < 1900 || yearNum > new Date().getFullYear()) return false;
    
    return true;
  };

  const getStepValidationErrors = (): string[] => {
    const errors: string[] = [];
    
    if (state.currentStep === 'data-pemesanan') {
      const { firstName, lastName, phone, email } = state.bookerData;
      const { firstName: tFirstName, lastName: tLastName, dateOfBirth, email: tEmail } = state.travelerData;
      
      // Booker data validation
      if (!firstName) errors.push('Booker first name is required');
      if (!lastName) errors.push('Booker last name is required');
      if (!phone) {
        errors.push('Booker phone number is required');
      } else if (!validatePhone(phone)) {
        errors.push('Booker phone number must be 10-15 digits');
      }
      if (!email) {
        errors.push('Booker email is required');
      } else if (!validateEmail(email)) {
        errors.push('Booker email format is invalid');
      }
      
      // Traveler data validation
      if (!tFirstName) errors.push('Traveler first name is required');
      if (!tLastName) errors.push('Traveler last name is required');
      if (!validateDateOfBirth(dateOfBirth)) {
        errors.push('Traveler date of birth is invalid');
      }
      if (!tEmail) {
        errors.push('Traveler email is required');
      } else if (!validateEmail(tEmail)) {
        errors.push('Traveler email format is invalid');
      }
    }
    
    if (state.currentStep === 'pembayaran-1' && !state.paymentMethod.selectedBank) {
      errors.push('Please select a bank for transfer');
    }
    
    if (state.currentStep === 'pembayaran-3' && !state.paymentVerified) {
      errors.push('Please upload proof of payment');
    }
    
    return errors;
  };

  return {
    currentStep: state.currentStep,
    currentStepIndex,
    steps,
    goToStep,
    goToNextStep,
    goToPreviousStep,
    canProceedToNext,
    getStepValidationErrors,
    isFirstStep: currentStepIndex === 0,
    isLastStep: currentStepIndex === steps.length - 1
  };
}
