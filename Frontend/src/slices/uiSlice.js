import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoginOpen: false,
  isSignupOpen: false,
  isMobileMenuOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openLogin:  (s) => { s.isLoginOpen = true; },
    closeLogin: (s) => { s.isLoginOpen = false; },
    openSignup:  (s) => { s.isSignupOpen = true; },
    closeSignup: (s) => { s.isSignupOpen = false; },
    toggleMobileMenu: (s) => { s.isMobileMenuOpen = !s.isMobileMenuOpen; },
  },
});

export const { openLogin, closeLogin, openSignup, closeSignup, toggleMobileMenu } = uiSlice.actions;
export default uiSlice.reducer;
