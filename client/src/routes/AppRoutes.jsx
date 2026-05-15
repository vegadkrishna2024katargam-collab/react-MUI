import MainLayout from '../layouts/MainLayout.jsx';
import DashboardLayout from '../layouts/DashboardLayout.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import Home from '../pages/Home.jsx';
import Login from '../pages/auth/Login.jsx';
import Register from '../pages/auth/Register.jsx';
import ForgotPassword from '../pages/auth/ForgotPassword.jsx';
import OtpVerification from '../pages/auth/OtpVerification.jsx';
import Products from '../pages/shop/Products.jsx';
import ProductDetails from '../pages/shop/ProductDetails.jsx';
import Cart from '../pages/shop/Cart.jsx';
import Wishlist from '../pages/shop/Wishlist.jsx';
import Checkout from '../pages/shop/Checkout.jsx';
import OrderSuccess from '../pages/shop/OrderSuccess.jsx';
import Profile from '../pages/dashboard/Profile.jsx';
import Orders from '../pages/dashboard/Orders.jsx';
import AddressBook from '../pages/dashboard/AddressBook.jsx';
import ChangePassword from '../pages/dashboard/ChangePassword.jsx';
import AdminDashboard from '../pages/admin/AdminDashboard.jsx';
import AdminProducts from '../pages/admin/AdminProducts.jsx';
import AdminCategories from '../pages/admin/AdminCategories.jsx';
import AdminUsers from '../pages/admin/AdminUsers.jsx';
import AdminOrders from '../pages/admin/AdminOrders.jsx';
import AdminSettings from '../pages/admin/AdminSettings.jsx';
import StaticPage from '../pages/StaticPage.jsx';
import NotFound from '../pages/NotFound.jsx';

export const routes = [
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/login', element: <Login /> },
      { path: '/register', element: <Register /> },
      { path: '/forgot-password', element: <ForgotPassword /> },
      { path: '/otp-verification', element: <OtpVerification /> },
      { path: '/products', element: <Products /> },
      { path: '/products/:id', element: <ProductDetails /> },
      { path: '/cart', element: <Cart /> },
      { path: '/wishlist', element: <Wishlist /> },
      { path: '/checkout', element: <Checkout /> },
      { path: '/order-success', element: <OrderSuccess /> },
      { path: '/about', element: <StaticPage title="About NovaCart" type="about" /> },
      { path: '/contact', element: <StaticPage title="Contact" type="contact" /> },
      { path: '/faq', element: <StaticPage title="FAQ" type="faq" /> },
      { path: '/privacy', element: <StaticPage title="Privacy Policy" type="privacy" /> },
      { path: '/terms', element: <StaticPage title="Terms & Conditions" type="terms" /> }
    ]
  },
  {
    element: <ProtectedRoute roles={['user', 'admin']} />,
    children: [
      {
        path: '/dashboard',
        element: <DashboardLayout />,
        children: [
          { path: 'profile', element: <Profile /> },
          { path: 'orders', element: <Orders /> },
          { path: 'wishlist', element: <Wishlist /> },
          { path: 'addresses', element: <AddressBook /> },
          { path: 'password', element: <ChangePassword /> }
        ]
      }
    ]
  },
  {
    element: <ProtectedRoute roles={['admin']} />,
    children: [
      {
        path: '/admin',
        element: <DashboardLayout admin />,
        children: [
          { index: true, element: <AdminDashboard /> },
          { path: 'products', element: <AdminProducts /> },
          { path: 'categories', element: <AdminCategories /> },
          { path: 'users', element: <AdminUsers /> },
          { path: 'orders', element: <AdminOrders /> },
          { path: 'settings', element: <AdminSettings /> }
        ]
      }
    ]
  },
  { path: '*', element: <NotFound /> }
];
