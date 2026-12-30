import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { videoService } from '../services/videoService';
import { subscriptionService } from '../services/subscriptionService';
import { Play, Film, ShieldCheck } from 'lucide-react';

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [vRes, pRes] = await Promise.all([
        videoService.getVideos({ limit: 8 }),
        subscriptionService.getPlans(),
      ]);
      setVideos(vRes.data.data || []);
      setPlans(pRes.data.data || []);
    } catch (err) {
      console.error('Failed to load home data', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light dark:bg-dark">
        <div className="inline-block w-8 h-8 border-4 border-primary-dark border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="py-24 md:py-32 text-center text-white relative overflow-hidden perspective">
        <div className="hero-grid absolute inset-0" />
        <div className="orb w-72 h-72 bg-indigo-500 top-10 -left-20" />
        <div className="orb w-80 h-80 bg-pink-500 bottom-0 right-0" style={{ animationDelay: '-3s' }} />
        <div className="relative z-10 max-w-5xl mx-auto px-4">
          <div className="inline-flex px-4 py-2 rounded-full border border-indigo-400/30 bg-indigo-400/10 text-indigo-300 text-sm font-medium mb-6 backdrop-blur-xl">
            Next-generation video experience
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight text-balance">
            Watch. Explore. <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400">Experience.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Premium video download management with secure quota enforcement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/videos" className="btn-primary px-8 py-4 text-lg">
              <Film className="w-5 h-5 mr-2" /> Browse Videos
            </Link>
            <Link to="/plans" className="btn-secondary px-8 py-4 text-lg">
              <ShieldCheck className="w-5 h-5 mr-2" /> View Plans
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8">Featured Videos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.length > 0 ? (
              videos.map((video) => (
                <article key={video._id} className="card group">
                  <div className="relative aspect-video overflow-hidden bg-dark-3">
                    <img src={video.thumbnail || 'https://via.placeholder.com/300x200'} alt={video.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <span className="absolute top-2 right-2 bg-white/90 text-dark text-xs font-medium px-2 py-1 rounded">
                      {Math.floor(video.duration / 60)}:{String(video.duration % 60).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-white mb-1">{video.title}</h3>
                    <p className="text-xs text-slate-400 mb-3">{video.category}</p>
                    <Link to={`/videos/${video._id}`} className="btn-primary w-full py-2 text-sm">
                      View Details
                    </Link>
                  </div>
                </article>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-dark-3 dark:text-dark-3/70">No videos available</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Choose Your Plan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.length > 0 ? (
              plans.map((plan) => (
                <div key={plan._id} className="card p-6 text-center">
                  <h3 className="text-lg font-bold text-white mb-2">{plan.displayName}</h3>
                  <p className="text-slate-400 text-sm mb-4">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-white">${plan.price}</span>
                  </div>
                  <button className="btn-primary w-full py-3">
                    {plan.name === 'FREE' ? 'Select Free' : 'Upgrade'}
                  </button>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-dark-3 dark:text-dark-3/70">No plans available</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;