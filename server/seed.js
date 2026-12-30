const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const Video = require('./models/Video');
const SubscriptionPlan = require('./models/SubscriptionPlan');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
    console.log('MongoDB connected for seeding');
    await Video.deleteMany({});
    await SubscriptionPlan.deleteMany({});
    await SubscriptionPlan.create([
      { name: 'FREE', displayName: 'Free', description: '1 download per day', price: 0, currency: 'USD', dailyLimit: 1, monthlyLimit: null, resetType: 'daily', features: ['1 download per day', 'Standard definition', 'Community support'], isActive: true, sortOrder: 1 },
      { name: 'BRONZE', displayName: 'Bronze', description: '5 downloads per day', price: 4.99, currency: 'USD', dailyLimit: 5, monthlyLimit: null, resetType: 'daily', features: ['5 downloads per day', 'HD quality', 'Email support'], isActive: true, sortOrder: 2 },
      { name: 'SILVER', displayName: 'Silver', description: '15 downloads per day', price: 9.99, currency: 'USD', dailyLimit: 15, monthlyLimit: null, resetType: 'daily', features: ['15 downloads per day', 'Full HD quality', 'Priority support'], isActive: true, isPopular: true, sortOrder: 3 },
      { name: 'GOLD', displayName: 'Gold', description: '30 downloads per day', price: 19.99, currency: 'USD', dailyLimit: 30, monthlyLimit: null, resetType: 'daily', features: ['30 downloads per day', '4K quality', '24/7 phone support', 'Early access'], isActive: true, sortOrder: 4 },
    ]);
    await Video.create([
      { title: 'Introduction to Web Development', description: 'Learn the basics of HTML, CSS, and JavaScript.', thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', category: 'Education', duration: 1200, fileSize: 150000000, views: 1250, downloadsCount: 45, isPublished: true, isDownloadable: true, accessStatus: 'public', visibilityStatus: 'visible' },
      { title: 'Advanced React Patterns', description: 'Master advanced React patterns.', thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134224a6cee?w=800&q=80', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', category: 'Programming', duration: 2400, fileSize: 350000000, views: 890, downloadsCount: 32, isPublished: true, isDownloadable: true, accessStatus: 'premium', visibilityStatus: 'visible' },
      { title: 'MongoDB Database Design', description: 'Design scalable databases with MongoDB.', thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2de6cb622?w=800&q=80', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', category: 'Database', duration: 1800, fileSize: 280000000, views: 650, downloadsCount: 28, isPublished: true, isDownloadable: true, accessStatus: 'public', visibilityStatus: 'visible' },
      { title: 'Node.js Production Deployment', description: 'Deploy Node.js applications to production.', thumbnail: 'https://images.unsplash.com/photo-1517694713264-7eb96930720f?w=800&q=80', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', category: 'DevOps', duration: 3000, fileSize: 420000000, views: 520, downloadsCount: 15, isPublished: true, isDownloadable: true, accessStatus: 'premium', visibilityStatus: 'visible' },
      { title: 'UI/UX Design Principles', description: 'Create beautiful user interfaces.', thumbnail: 'https://images.unsplash.com/photo-1585570461226-30644e79626e?w=800&q=80', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', category: 'Design', duration: 1500, fileSize: 200000000, views: 780, downloadsCount: 41, isPublished: true, isDownloadable: true, accessStatus: 'public', visibilityStatus: 'visible' },
    ]);
    console.log('Seed complete: plans and videos created');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seed();
