import {
    createadvertisement_addons,
    getAlladvertisement_addons, 
    getadvertisement_addons, 
    updateadvertisement_addons, 
    deleteadvertisement_addons
} from "../services/advertisement_addonsService.js";


export const create_advertisement_addons = async (req, res) => {
  try {
    const adSlot = await createadvertisement_addons(req.body);
    res.status(201).json(adSlot);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAll_advertisement_addons = async (req, res) => {
  try {
    const adSlots = await getAlladvertisement_addons();
    res.status(200).json(adSlots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const get_advertisement_addons = async (req, res) => {
  try {
    const adSlot = await getadvertisement_addons(req.params.id);
    if (!adSlot) {
      return res.status(404).json({ message: "Ad slot not found" });
    }
    res.status(200).json(adSlot);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const update_advertisement_addons = async (req, res) => {
  try {
    const adSlot = await updateadvertisement_addons(req.params.id, req.body);
    if (!adSlot) {
      return res.status(404).json({ message: "Ad slot not found" });
    }
    res.status(200).json({ message: "Ad slot updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const delete_advertisement_addons = async (req, res) => {
  try {
    const adSlot = await deleteadvertisement_addons(req.params.id);
    if (!adSlot) {
      return res.status(404).json({ message: "Ad slot not found" });
    }
    res.status(200).json({ message: "Ad slot deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
