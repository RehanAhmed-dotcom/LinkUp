import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from '@reduxjs/toolkit';
import storage from '@react-native-async-storage/async-storage';
import UserSlice from '../redux/Auth';
// import UserTypeSlice from '../redux/Select_Type';

import { persistReducer } from 'redux-persist';
import onboardingSlice from '../redux/OnBoardingSlice';


// import SplashSlice from './SplashSlice';
let persistConfig = {
    key: 'root',
    storage,
    whitelist: ['onboarding', 'user'],
};
let rootReducer = combineReducers({

    user: UserSlice,
    onboarding: onboardingSlice,


});
let persistedReducer = persistReducer(persistConfig, rootReducer);
const Store = configureStore({ reducer: persistedReducer });

export default Store;
