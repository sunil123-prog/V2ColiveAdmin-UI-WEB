import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../redux/slices/authSlice'; 
import profileReducer from '../redux/slices/adminApiSlice';
import tenantReducer from '../redux/slices/addTenantSlice'
import roomReducer from '../redux/slices/roomSlice'
const store = configureStore({
    reducer: {
        auth: authReducer,
       profile: profileReducer,
        tenant: tenantReducer,
        rooms: roomReducer,
     
    }
});

export default store;
