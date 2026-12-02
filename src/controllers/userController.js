import createHttpError from 'http-errors';

import { saveFileToCloudinary } from '../utils/saveFileToCloudinary.js';

export const updateUserAvatar = async (req, res) => {
  if (!req.file) {
    throw createHttpError(400, 'No file');
  }

  const { user } = req;
  let uploadedImage;

  try {
    uploadedImage = await saveFileToCloudinary(req.file.buffer, user._id);
  } catch {
    throw createHttpError(500, 'Failed to upload avatar');
  }

  user.avatar = uploadedImage.secure_url;
  await user.save();

  res.status(200).json({ url: user.avatar });
};
