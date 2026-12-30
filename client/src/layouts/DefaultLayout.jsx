import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const DefaultLayout = () => {
  return (
    <div className="min-h-screen text-slate-100 transition-colors duration-300">
      <Navbar />
      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
};

export default DefaultLayout;