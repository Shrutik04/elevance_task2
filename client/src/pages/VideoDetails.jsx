import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { videoService } from '../services/videoService';
import { ArrowLeft, Play } from 'lucide-react';

const VideoDetails = () => {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    videoService.getVideo(id)
      .then((res) => setVideo(res.data.data))
      .catch(() => setVideo(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-10 h-10 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin" /></div>;
  if (!video) return <div className="min-h-screen flex items-center justify-center text-slate-400">Video not found.</div>;

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <Link to="/videos" className="inline-flex items-center gap-2 text-slate-400 hover:text-indigo-300 mb-8"><ArrowLeft className="w-4 h-4" /> Back to videos</Link>
        <div className="glass-panel p-4 md:p-8 perspective">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 shadow-2xl">
            <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
            <a href={video.videoUrl} target="_blank" rel="noreferrer" className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/20 transition">
              <span className="w-20 h-20 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 flex items-center justify-center shadow-2xl"><Play className="w-9 h-9 text-white ml-1" /></span>
            </a>
          </div>
          <div className="mt-8">
            <span className="text-indigo-300 text-sm font-medium">{video.category}</span>
            <h1 className="text-4xl font-black text-white mt-2 mb-4">{video.title}</h1>
            <p className="text-slate-400 leading-7">{video.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoDetails;
