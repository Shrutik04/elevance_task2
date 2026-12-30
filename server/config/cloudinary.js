const { v2: cloudinary } = require('cloudinary');

if (
  process.env.USE_CLOUDINARY === 'true' &&
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY
) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  console.log('Cloudinary configured');
} else {
  console.log('Cloudinary disabled - using local/mock storage');
}

module.exports = cloudinary;