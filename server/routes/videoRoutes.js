const express = require('express');
const router = express.Router();
const {
  getVideos,
  getVideo,
  createVideo,
  updateVideo,
  deleteVideo,
  getCategories,
} = require('../controllers/videoController');
const { validate } = require('../middleware/validate');
const { createVideoSchema, updateVideoSchema, videoQuerySchema } = require('../validators/videoValidators');

router.get('/', validate(videoQuerySchema), getVideos);
router.get('/categories', getCategories);
router.get('/:id', getVideo);

module.exports = router;