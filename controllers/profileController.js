const profileModel = require('../models/profileModel');

async function getAllProfiles(req, res, next) {
  try {
    const profiles = await profileModel.findAll();
    return res.status(200).json(profiles);
  } catch (err) {
    return next(err);
  }
}

async function getProfileById(req, res, next) {
  try {
    const profile = await profileModel.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    return res.status(200).json(profile);
  } catch (err) {
    return next(err);
  }
}

async function createProfile(req, res, next) {
  try {
    const created = await profileModel.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
}

async function updateProfile(req, res, next) {
  try {
    const updated = await profileModel.updateById(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    return res.status(200).json(updated);
  } catch (err) {
    return next(err);
  }
}

async function deleteProfile(req, res, next) {
  try {
    const deleted = await profileModel.removeById(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    return res.status(200).json({ message: 'Profile deleted' });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};