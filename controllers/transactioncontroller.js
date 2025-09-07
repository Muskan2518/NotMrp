const Transaction = require('../models/transactionSchema');

exports.getTransactions = async (req, res) => {
  try {
    const { type, startDate, endDate } = req.query;
    let filters = { businessId: req.user.businessId };

    if (type) {
      filters.type = type;
    }

    if (startDate && endDate) {
      filters.date = { 
        $gte: new Date(startDate), 
        $lte: new Date(endDate) 
      };
    }

    const transactions = await Transaction.find(filters).sort({ date: -1 });
    res.status(200).json(transactions);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
};
const Product = require('../models/productSchema');
const mongoose = require('mongoose');

exports.recordTransaction = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { type, products, customerId, vendorId } = req.body;
    let totalAmount = 0;

    for (const item of products) {
      const product = await Product.findById(item.productId).session(session);
      if (!product) {
        throw new Error(`Product not found with ID: ${item.productId}`);
      }

      if (type === 'sale') {
        if (product.stock < item.quantity) {
          throw new Error(`Insufficient stock for product: ${product.name}`);
        }
        product.stock -= item.quantity;
      } else if (type === 'purchase') {
        product.stock += item.quantity;
      }
      await product.save({ session });
      totalAmount += item.quantity * item.price;
    }

    const newTransaction = new Transaction({
      type,
      products,
      totalAmount,
      customerId,
      vendorId,
      businessId: req.user.businessId,
    });
    await newTransaction.save({ session });

    await session.commitTransaction();
    res.status(201).json(newTransaction);
  } catch (err) {
    await session.abortTransaction();
    res.status(400).json({ error: err.message });
  } finally {
    session.endSession();
  }
};