import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { videoService } from '../services/videoService';
import { Search, Play, Video } from 'lucide-react';

const Videos = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('latest');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadData();
  }, [search, category, sort]);

  const loadData = async () => {
    try {
      const [vRes, cRes] = await Promise.all([
        videoService.getVideos({ search: search || undefined, category: category === 'all' ? undefined : category, sort }),
        videoService.getCategories(),
      ]);
      setVideos(vRes.data.data || []);
      setCategories(cRes.data.data || []);
    } catch (err) {
      console.error('Failed to load videos', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (<div className="min-h-screen flex items-center justify-center bg-light dark:bg-dark"><div className="inline-block w-8 h-8 border-4 border-primary-dark border-t-transparent rounded-full animate-spin"></div></div>);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-black text-white">Video Library</h1>
            <p className="text-slate-400">Explore the full collection in a modern 3D interface.</p>
          </div>
          <div className="flex items-center gap-4">
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-field text-sm">
              <option value="all">All Categories</option>
              {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="input-field text-sm">
              <option value="latest">Latest</option><option value="popular">Popular</option><option value="title">Title A-Z</option>
            </select>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-3" />
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-10 pr-4 text-sm" placeholder="Search videos..." />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {videos.length > 0 ? (
            videos.map((video) => (
              <article key={video._id} className="card group cursor-pointer">
                <div className="relative aspect-video overflow-hidden bg-dark-3">
                  <img src={video.thumbnail || 'https://via.placeholder.com/300x200'} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 bg-primary-dark rounded-full flex items-center justify-center"><Play className="w-6 h-6 text-white ml-1" /></div>
                  </div>
                  <span className="absolute top-2 right-2 bg-white/90 text-dark text-xs font-medium px-2 py-1 rounded">{Math.floor(video.duration / 60)}:{String(video.duration % 60).padStart(2, '0')}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-white mb-1 group-hover:text-indigo-300 transition-colors">{video.title}</h3>
                  <p className="text-xs text-slate-400 mb-3">{video.category}</p>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-dark-3">{video.views} views</span>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${video.isDownloadable ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>{video.isDownloadable ? 'Downloadable' : 'Premium'}</span>
                  </div>
                  <Link to={`/videos/${video._id}`} className="btn-secondary w-full py-2 text-sm text-center">Details</Link>
                </div>
              </article>
            ))
          ) : (
            <div className="col-span-full text-center py-16">
              <div className="w-16 h-16 bg-dark-3 rounded-full flex items-center justify-center mx-auto mb-4"><Video className="w-8 h-8 text-dark-3" /></div>
              <h3 className="text-lg font-medium text-dark dark:text-white mb-2">No videos found</h3>
              <p className="text-dark-3 dark:text-dark-3/70">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Videos;