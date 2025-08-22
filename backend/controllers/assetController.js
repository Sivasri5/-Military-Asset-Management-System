import Asset from "../models/Asset.js";

export const getAssets = async (req, res) => {
  const assets = await Asset.find();
  res.json(assets);
};

// Add new asset
export const addAsset = async (req, res) => {
  const asset = new Asset(req.body);
  await asset.save();
  res.status(201).json(asset);
};
