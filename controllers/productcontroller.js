const Product = require('../models/productSchema');

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({ businessId: req.user.businessId });
    res.status(200).json(products);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.addProduct = async (req, res) => {
  try {
    const { name, description, price, stock, category } = req.body;

    const newProduct = new Product({
      name,
      description,
      price,
      stock,
      category,
      businessId: req.user.businessId
    });

    await newProduct.save();

    res.status(201).json(newProduct);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
};


exports.updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const updateData = req.body;

    const product = await Product.findOneAndUpdate(
      { _id: productId, businessId: req.user.businessId },
      updateData,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ msg: 'Product not found or not authorized' });
    }

    res.json(product);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({
      _id: req.params.id,
      businessId: req.user.businessId,
    });

    if (!product) {
      return res.status(404).json({ msg: 'Product not found or not authorized' });
    }

    res.json({ msg: 'Product removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
};