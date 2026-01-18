import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ChangePassword from './pages/ChangePassword';
import AdminDashboard from './pages/AdminDashboard';
import StoreList from './pages/StoreList';
import OwnerDashboard from './pages/StoreOwnerDashboard';
import { useAuth } from './context/AuthContext';

function Home() {
  const { user } = useAuth();
  if (user) {
    if (user.role === 'admin') return <AdminDashboard />;
    if (user.role === 'store_owner') return <OwnerDashboard />;
    return <StoreList />;
  }
  return (
    <div style={{ marginTop: '20vh' }}>
      <h1>Welcome to RateMyStore</h1>
      <p>Please login or signup to continue.</p>
    </div>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Home />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/change-password" element={<ChangePassword />} />
        </Route>

        <Route element={<ProtectedRoute roles={['admin']} />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Route>

        <Route element={<ProtectedRoute roles={['store_owner']} />}>
          <Route path="/owner/dashboard" element={<OwnerDashboard />} />
        </Route>

        <Route element={<ProtectedRoute roles={['user']} />}>
          <Route path="/stores" element={<StoreList />} />
        </Route>

      </Routes>
    </>
  );
}

export default App;
