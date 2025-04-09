import Subscriber from "../models/subscribersModel.js";

// Normalize email: lowercase and trim
const normalizeEmail = (email) => email.trim().toLowerCase();

export const createSubscriber = async (data) => {
  const normalizedEmail = normalizeEmail(data.email);

  const existing = await Subscriber.find();
  const exists = existing.some(
    (sub) => normalizeEmail(sub.email) === normalizedEmail
  );

  if (exists) {
    throw new Error("Email already subscribed");
  }

  // Store as user entered
  return await Subscriber.create(data);
};

export const getAllSubscribers = async () => {
  return await Subscriber.find();
};

export const getSubscriberById = async (id) => {
  return await Subscriber.findById(id);
};

export const updateSubscriber = async (id, data) => {
  const normalizedEmail = normalizeEmail(data.email);

  const others = await Subscriber.find({ _id: { $ne: id } });
  const exists = others.some(
    (sub) => normalizeEmail(sub.email) === normalizedEmail
  );

  if (exists) {
    throw new Error("Subscribed emial is already exists");
  }

  // Store as user entered
  return await Subscriber.findByIdAndUpdate(id, data, { new: true });
};

export const deleteSubscriber = async (id) => {
  return await Subscriber.findByIdAndDelete(id);
};
