export const uploadImages = (req, res) => {
  const files = req.files || [];
  res.status(201).json({
    images: files.map((file) => `/uploads/${file.filename}`)
  });
};
