const Product = require('../models/productSchema');

exports.getInventoryReport = async (req, res) => {
  try {
    const report = await Product.aggregate([
      // 1. Filter documents to include only those for the authenticated business
      { $match: { businessId: req.user.businessId } },
      
      // 2. Group by category and sum up stock and total value
      {
        $group: {
          _id: '$category',
          totalProducts: { $sum: 1 },
          totalStock: { $sum: '$stock' },
          totalValue: { $sum: { $multiply: ['$price', '$stock'] } }
        }
      },
      
      // 3. Project the final fields to make the output clean
      {
        $project: {
          _id: 0,
          category: '$_id',
          totalProducts: 1,
          totalStock: 1,
          totalValue: 1
        }
      }
    ]);
    
    res.status(200).json(report);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
};
const Transaction = require('../models/transactionSchema');
const mongoose = require('mongoose'); // Import mongoose to use ObjectId

exports.getTransactionsReport = async (req, res) => {
  try {
    const businessObjectId = new mongoose.Types.ObjectId(req.user.businessId);

    const pipeline = [
      {
        $match: {
          businessId: businessObjectId, // Use the converted ObjectId here
        }
      },
      
      {
        $group: {
          _id: '$type',
          totalTransactions: { $sum: 1 },
          totalAmount: { $sum: '$totalAmount' }
        }
      },
      
      {
        $project: {
          _id: 0,
          transactionType: '$_id',
          totalTransactions: 1,
          totalAmount: 1
        }
      }
    ];

    const report = await Transaction.aggregate(pipeline);
    
    res.status(200).json(report);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
};