import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Enrollment from '../models/Enrollment.js';
import Subject from '../models/Subject.js';

export const register = async (req, res) => {
  try {
    const { user_id, name, email, password, role, student_id, faculty_id, device_id, branch, year, subject_ids } = req.body;
    
    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      user_id, 
      name, 
      email, 
      password: hashedPassword, 
      role, 
      student_id, 
      faculty_id, 
      device_id: device_id || `device-${Date.now()}`, // Fallback for testing
      branch, 
      year
    });

    if (user) {
      if (role === 'Student' && subject_ids && Array.isArray(subject_ids)) {
        for (const subId of subject_ids) {
          const subject = await Subject.findById(subId);
          if (subject) {
            await Enrollment.create({
              enrollment_id: `ENR-${user.user_id}-${subject.subject_code}`,
              student_id: user._id,
              subject_id: subject._id,
              semester_year: `${subject.semester} 2026` // Hardcoded to match seed data pattern
            });
          }
        }
      }

      res.status(201).json({
        _id: user._id, user_id: user.user_id, name: user.name, email: user.email, role: user.role,
        token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' })
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id, user_id: user.user_id, name: user.name, email: user.email, role: user.role,
        token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' })
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
