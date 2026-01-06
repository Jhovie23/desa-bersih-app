import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { PickupRequest } from './pages/PickupRequest';
import { Tracking } from './pages/Tracking';
import { Login } from './pages/Login';
import { SignUp } from './pages/SignUp';
import { Rewards } from './pages/Rewards';
import { Profile } from './pages/Profile';
import { AccountSettings } from './pages/AccountSettings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Main App Routes */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/rewards" element={<Rewards />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        
        {/* Standalone Routes */}
        <Route path="/request" element={<PickupRequest />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/settings" element={<AccountSettings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
