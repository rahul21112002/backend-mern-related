import {
  createSubscriber,
  getAllSubscribers,
  getSubscriberById,
  updateSubscriber,
  deleteSubscriber,
} from "../services/subscribersService.js";

export const create_Subscriber = async (req, res) => {
  try {
    const subscriber = await createSubscriber(req.body);
    res.status(201).json(subscriber);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAll_Subscribers = async (req, res) => {
  try {
    const subscribers = await getAllSubscribers();
    res.status(200).json(subscribers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const get_Subscriber_ById = async (req, res) => {
  try {
    const subscriber = await getSubscriberById(req.params.id);
    if (!subscriber) {
      return res.status(404).json({ message: "Subscriber not found" });
    }
    res.status(200).json(subscriber);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const update_Subscriber = async (req, res) => {
  try {
    const subscriber = await updateSubscriber(req.params.id, req.body);
    if (!subscriber) {
      return res.status(404).json({ message: "Subscriber not found" });
    }
    res.status(200).json(subscriber);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const delete_Subscriber = async (req, res) => {
  try {
    const subscriber = await deleteSubscriber(req.params.id);
    if (!subscriber) {
      return res.status(404).json({ message: "Subscriber not found" });
    }
    res.status(200).json({ message: "Subscriber deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
