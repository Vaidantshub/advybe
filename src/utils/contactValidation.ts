export interface ContactFormState {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormState, string>>;

export function validateContactForm(state: ContactFormState): ContactFormErrors {
  const next: ContactFormErrors = {};
  if (!state.fullName.trim()) next.fullName = 'Please enter your full name.';
  if (!state.businessName.trim()) next.businessName = 'Please enter your business or brand name.';
  if (!state.email.trim()) {
    next.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
    next.email = 'Please enter a valid email address.';
  }
  if (state.phone.trim() && !/^[+\d\s().-]{7,20}$/.test(state.phone.trim())) {
    next.phone = 'Please enter a valid phone number or leave blank.';
  }
  if (!state.service) next.service = 'Please select the service you need.';
  if (!state.budget) next.budget = 'Please select an estimated project budget.';
  if (state.description.trim().length < 15) {
    next.description = 'Please share at least a brief overview (15+ characters).';
  }
  return next;
}
