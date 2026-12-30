import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import DefaultLayout from './layouts/DefaultLayout';
import Home from './pages/Home';
import Videos from './pages/Videos';
import VideoDetails from './pages/VideoDetails';
import Plans from './pages/Plans';

const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-light dark:bg-dark">
    <div className="text-center px-4">
      <h1 className="text-3xl font-bold text-dark dark:text-white mb-3">Page not found</h1>
      <p className="text-dark-3 dark:text-dark-3/70 mb-6">
        This route does not have a page in the current project.
      </p>
      <Link to="/" className="btn-primary px-6 py-3">
        Go to home
      </Link>
    </div>
  </div>
);

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<DefaultLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/videos/:id" element={<VideoDetails />} />
        <Route path="/plans" element={<Plans />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
