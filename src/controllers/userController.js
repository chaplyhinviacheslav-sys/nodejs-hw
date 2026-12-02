import createHttpError from 'http-errors';

import { User } from '../models/user.js';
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

  const updatedUser = await User.findByIdAndUpdate(
    user._id,
    { avatar: uploadedImage.secure_url },
    { returnDocument: 'after' },
  );

  if (!updatedUser) {
    throw createHttpError(404, 'User not found');
  }

  res.status(200).json({ url: updatedUser.avatar });
};
