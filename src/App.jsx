import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';

import Dashboard from './screens/Dashboard';
import Login from './screens/Login';
import ForgotPassword from './components/ForgotPassword';
import AddRoom from './screens/AddRoom';
import AddTenant from './screens/AddTenant';
import GenerateBill from './screens/GenerateBill';
import Remind from './screens/Remind';
import ProfileScreen from './screens/ProfileScreen';
import AllTenants from './screens/AllTenants';
import TenantProfile from './screens/TenantProfile';
import EditTenantProfile from './screens/EditTenantProfile';

// Wrapper to handle conditional Navbar
const Layout = ({ children }) => {
  const location = useLocation();
  const hideNavbarPaths = ['/login', '/forgotpassword'];

  return (
    <>
      {!hideNavbarPaths.includes(location.pathname) && <Navbar />}
      <div className='p-6'>{children}</div>
    </>
  );
};

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Public Routes */}
          <Route path='/login' element={<Login />} />
          <Route path='/forgotpassword' element={<ForgotPassword />} />

          {/* Private Routes */}
          <Route path='/' element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path='/addroom' element={<PrivateRoute><AddRoom /></PrivateRoute>} />
          <Route path='/addtenant' element={<PrivateRoute><AddTenant /></PrivateRoute>} />
          <Route path='/generatebills' element={<PrivateRoute><GenerateBill /></PrivateRoute>} />
          <Route path='/remind' element={<PrivateRoute><Remind /></PrivateRoute>} />
          <Route path='/adminprofile' element={<PrivateRoute><ProfileScreen /></PrivateRoute>} />
          <Route path='/alltenants' element={<PrivateRoute><AllTenants /></PrivateRoute>} />
          <Route path='/tenants/:id' element={<PrivateRoute><TenantProfile /></PrivateRoute>} />
          <Route path='/editprofile/:id' element={<PrivateRoute><EditTenantProfile /></PrivateRoute>} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
