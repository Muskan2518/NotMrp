const Contact = require('../models/contactSchema');

exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find({ businessId: req.user.businessId });
    res.status(200).json(contacts);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
};


exports.getContactById = async (req, res) => {
  try {
    const contact = await Contact.findOne({
      _id: req.params.id,
      businessId: req.user.businessId
    });

    if (!contact) {
      return res.status(404).json({ msg: 'Contact not found or not authorized' });
    }

    res.status(200).json(contact);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.addContact = async (req, res) => {
  try {
    const { name, phone, email, address, type } = req.body;

    const newContact = new Contact({
      name,
      phone,
      email,
      address,
      type,
      businessId: req.user.businessId,
    });

    await newContact.save();

    res.status(201).json(newContact);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateContact = async (req, res) => {
  try {
    const contact = await Contact.findOneAndUpdate(
      {
        _id: req.params.id,
        businessId: req.user.businessId,
      },
      req.body,
      { new: true, runValidators: true }
    );

    if (!contact) {
      return res.status(404).json({ msg: 'Contact not found or not authorized' });
    }

    res.json(contact);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findOneAndDelete({
      _id: req.params.id,
      businessId: req.user.businessId,
    });

    if (!contact) {
      return res.status(404).json({ msg: 'Contact not found or not authorized' });
    }

    res.json({ msg: 'Contact removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
};