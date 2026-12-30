const z = require('zod');

const createVideoSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  description: z.string().max(2000).optional(),
  thumbnail: z.string().url('Thumbnail must be a valid URL'),
  videoUrl: z.string().url('Video URL must be a valid URL'),
  category: z.string().min(1, 'Category is required'),
  duration: z.number().positive('Duration must be positive'),
  fileSize: z.number().positive('File size must be positive'),
  isPublished: z.boolean().optional(),
  isDownloadable: z.boolean().optional(),
  accessStatus: z.enum(['public', 'premium', 'restricted']).optional(),
  visibilityStatus: z.enum(['visible', 'hidden']).optional(),
});

const updateVideoSchema = createVideoSchema.partial();

const videoQuerySchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  sort: z.enum(['latest', 'popular', 'title']).optional(),
  page: z.string().transform(Number).default('1'),
  limit: z.string().transform(Number).default('12'),
});

module.exports = { createVideoSchema, updateVideoSchema, videoQuerySchema };