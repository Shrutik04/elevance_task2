const validate = (schema) => {
  return (req, res, next) => {
    const target = req.method === 'GET' ? req.query : req.body;
    const result = schema.safeParse(target);
    if (!result.success) {
      const messages = result.error.issues.map((e) => e.message).join(', ');
      return res.status(400).json({
        success: false,
        message: messages || 'Validation error',
      });
    }
    next();
  };
};

module.exports = { validate };