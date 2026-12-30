const Video = require('../models/Video');
const asyncHandler = require('../middleware/asyncHandler');
const cloudinary = require('../config/cloudinary');

// @desc    Get all videos with search, filter, sort
// @route   GET /api/videos
// @access  Public
exports.getVideos = asyncHandler(async (req, res) => {
  const { search, category, sort, page = 1, limit = 12 } = req.query;

  const query = { isPublished: true, visibilityStatus: 'visible' };

  if (category) query.category = category;
  if (search) {
    query.$text = { $search: search };
  }

  let sortOption = { createdAt: -1 };
  if (sort === 'popular') sortOption = { downloadsCount: -1, views: -1 };
  if (sort === 'title') sortOption = { title: 1 };

  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 12;

  const videos = await Video.find(query)
    .sort(sortOption)
    .skip((pageNum - 1) * limitNum)
    .limit(limitNum);

  const total = await Video.countDocuments(query);

  res.json({
    success: true,
    count: videos.length,
    total,
    totalPages: Math.ceil(total / limitNum),
    page: pageNum,
    data: videos,
  });
});

// @desc    Get single video
// @route   GET /api/videos/:id
// @access  Public
exports.getVideo = asyncHandler(async (req, res) => {
  const video = await Video.findById(req.params.id);

  if (!video) {
    return res.status(404).json({ success: false, message: 'Video not found' });
  }

  res.json({ success: true, data: video });
});

// @desc    Create video (Admin)
// @route   POST /api/videos
// @access  Private/Admin
exports.createVideo = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    thumbnail,
    videoUrl,
    category,
    duration,
    fileSize,
    isPublished,
    isDownloadable,
    accessStatus,
    visibilityStatus,
  } = req.body;

  const video = await Video.create({
    title,
    description,
    thumbnail,
    videoUrl,
    category,
    duration,
    fileSize,
    isPublished: isPublished !== undefined ? isPublished : true,
    isDownloadable: isDownloadable !== undefined ? isDownloadable : true,
    accessStatus,
    visibilityStatus,
    uploadedBy: req.user.id,
  });

  await AuditLog.create({
    action: 'VIDEO_CREATE',
    performedBy: req.user.id,
    performedByUsername: req.user.username,
    targetType: 'video',
    targetId: video._id,
    details: { title, category },
    ipAddress: req.ip,
    userAgent: req.get('User-Agent'),
  });

  res.status(201).json({ success: true, data: video });
});

// @desc    Update video (Admin)
// @route   PUT /api/videos/:id
// @access  Private/Admin
exports.updateVideo = asyncHandler(async (req, res) => {
  let video = await Video.findById(req.params.id);

  if (!video) {
    return res.status(404).json({ success: false, message: 'Video not found' });
  }

  video = await Video.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  await AuditLog.create({
    action: 'VIDEO_UPDATE',
    performedBy: req.user.id,
    performedByUsername: req.user.username,
    targetType: 'video',
    targetId: video._id,
    details: req.body,
    ipAddress: req.ip,
    userAgent: req.get('User-Agent'),
  });

  res.json({ success: true, data: video });
});

// @desc    Delete video (Admin)
// @route   DELETE /api/videos/:id
// @access  Private/Admin
exports.deleteVideo = asyncHandler(async (req, res) => {
  const video = await Video.findById(req.params.id);

  if (!video) {
    return res.status(404).json({ success: false, message: 'Video not found' });
  }

  await Video.findByIdAndDelete(req.params.id);

  await AuditLog.create({
    action: 'VIDEO_DELETE',
    performedBy: req.user.id,
    performedByUsername: req.user.username,
    targetType: 'video',
    targetId: video._id,
    details: { title: video.title },
    ipAddress: req.ip,
    userAgent: req.get('User-Agent'),
  });

  res.json({ success: true, message: 'Video deleted' });
});

// @desc    Get categories
// @route   GET /api/videos/categories
// @access  Public
exports.getCategories = asyncHandler(async (req, res) => {
  const categories = await Video.distinct('category', {
    isPublished: true,
    visibilityStatus: 'visible',
  });
  res.json({ success: true, data: categories });
});