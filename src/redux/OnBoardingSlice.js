import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    onBoardingStatus: false,
};
const onboardingSlice = createSlice({
    name: 'onboarding',
    initialState,
    reducers: {
        setOnboarding: (state, action) => {
            state.onBoardingStatus = true;
        },
    },
});

export const { setOnboarding } = onboardingSlice.actions;
export default onboardingSlice.reducer;
