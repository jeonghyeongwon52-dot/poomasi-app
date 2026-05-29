const User = require('../models/User');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { email, password, name, address, lat, lng } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    const user = new User({ 
      email, 
      password, 
      name, 
      location: {
        address,
        type: 'Point',
        coordinates: [parseFloat(lng), parseFloat(lat)] // [longitude, latitude]
      }
    });
    await user.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'your_super_secret_key_change_this_in_production', {
      expiresIn: '1d'
    });
    res.json({ token, user: { 
      id: user._id, 
      name: user.name, 
      email: user.email, 
      address: user.location.address, 
      coordinates: user.location.coordinates,
      temperature: user.temperature 
    } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
