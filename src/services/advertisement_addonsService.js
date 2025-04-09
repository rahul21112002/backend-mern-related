import advertisement_addons from "../models/advertisement_addonsModel.js";

// Normalize name: trim, lowercase, remove all inner spaces
const normalizeName = (name) => name.replace(/\s+/g, "").trim().toLowerCase();

export const createadvertisement_addons = async (data) => {
  const normalizedName = normalizeName(data.name);

  // Fetch all and check for duplicates
  const allAds = await advertisement_addons.find();
  const exists = allAds.some((ad) => normalizeName(ad.name) === normalizedName);

  if (exists) {
    throw new Error("Advertisement slot name must be unique");
  }

  // Store user-entered name as-is
  return await advertisement_addons.create(data);
};

export const getAlladvertisement_addons = async () => {
  return await advertisement_addons.find();
};

export const getadvertisement_addons = async (id) => {
  return await advertisement_addons.findById(id);
};

export const updateadvertisement_addons = async (id, data) => {
  const normalizedName = normalizeName(data.name);

  // Check if the updated name (normalized) exists in others
  const allAds = await advertisement_addons.find({ _id: { $ne: id } });
  const exists = allAds.some((ad) => normalizeName(ad.name) === normalizedName);

  if (exists) {
    throw new Error("Advertisement slot name must be unique");
  }

  // Store the original format
  return await advertisement_addons.findByIdAndUpdate(id, data, { new: true });
};

export const deleteadvertisement_addons = async (id) => {
  return await advertisement_addons.findByIdAndDelete(id);
};
