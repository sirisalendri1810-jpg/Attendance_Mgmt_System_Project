import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/User.js';
import Subject from './models/Subject.js';
import Enrollment from './models/Enrollment.js';

dotenv.config();

const seedDB = async () => {
  try {
    console.log('🚀 Starting AuraAI Database Reset & Seed...');

    // Clear existing data
    await User.deleteMany();
    await Subject.deleteMany();
    await Enrollment.deleteMany();
    console.log('✅ Database purged.');

    const hash = async (pwd) => await bcrypt.hash(pwd, await bcrypt.genSalt(10));

    // ── ADMIN (1) ──────────────────────────
    const admins = [
      { user_id: 'ADM001', name: 'System Admin', email: 'admin@aura.com', password: await hash('adminpass'), role: 'Admin', device_id: 'dev-admin1', photo_url: 'https://ui-avatars.com/api/?name=System+Admin&background=6366F1&color=fff' },
    ];
    await User.insertMany(admins);
    console.log('✅ 1 Admin created.');

    // ── FACULTY (20) ──────────────────────────
    const facultyData = [
      { user_id: 'F001', name: 'Dr. Ramesh Kumar', email: 'ramesh1@college.com', password: await hash('fac001'), role: 'Faculty', faculty_id: 'F001', device_id: 'dev-F001', branch: 'CSE', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Dr.+Ramesh+Kumar&background=10b981&color=fff' },
      { user_id: 'F002', name: 'Dr. Anjali Mehta', email: 'anjali2@college.com', password: await hash('fac002'), role: 'Faculty', faculty_id: 'F002', device_id: 'dev-F002', branch: 'CSE', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Dr.+Anjali+Mehta&background=3b82f6&color=fff' },
      { user_id: 'F003', name: 'Prof. Suresh Rao', email: 'suresh3@college.com', password: await hash('fac003'), role: 'Faculty', faculty_id: 'F003', device_id: 'dev-F003', branch: 'CSE', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Prof.+Suresh+Rao&background=f59e0b&color=fff' },
      { user_id: 'F004', name: 'Dr. Kavita Nair', email: 'kavita4@college.com', password: await hash('fac004'), role: 'Faculty', faculty_id: 'F004', device_id: 'dev-F004', branch: 'ECE', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Dr.+Kavita+Nair&background=ef4444&color=fff' },
      { user_id: 'F005', name: 'Prof. Arvind Das', email: 'arvind5@college.com', password: await hash('fac005'), role: 'Faculty', faculty_id: 'F005', device_id: 'dev-F005', branch: 'ECE', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Prof.+Arvind+Das&background=8b5cf6&color=fff' },
      { user_id: 'F006', name: 'Dr. Meena Iyer', email: 'meena6@college.com', password: await hash('fac006'), role: 'Faculty', faculty_id: 'F006', device_id: 'dev-F006', branch: 'ECE', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Dr.+Meena+Iyer&background=ec4899&color=fff' },
      { user_id: 'F007', name: 'Prof. Rajesh Gupta', email: 'rajesh7@college.com', password: await hash('fac007'), role: 'Faculty', faculty_id: 'F007', device_id: 'dev-F007', branch: 'MECHANICAL', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Prof.+Rajesh+Gupta&background=14b8a6&color=fff' },
      { user_id: 'F008', name: 'Dr. Sneha Patel', email: 'sneha8@college.com', password: await hash('fac008'), role: 'Faculty', faculty_id: 'F008', device_id: 'dev-F008', branch: 'MECHANICAL', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Dr.+Sneha+Patel&background=f97316&color=fff' },
      { user_id: 'F009', name: 'Prof. Mohan Reddy', email: 'mohan9@college.com', password: await hash('fac009'), role: 'Faculty', faculty_id: 'F009', device_id: 'dev-F009', branch: 'MECHANICAL', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Prof.+Mohan+Reddy&background=6366f1&color=fff' },
      { user_id: 'F010', name: 'Dr. Priya Singh', email: 'priya10@college.com', password: await hash('fac010'), role: 'Faculty', faculty_id: 'F010', device_id: 'dev-F010', branch: 'CIVIL', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Dr.+Priya+Singh&background=84cc16&color=fff' },
      { user_id: 'F011', name: 'Prof. Kiran Babu', email: 'kiran11@college.com', password: await hash('fac011'), role: 'Faculty', faculty_id: 'F011', device_id: 'dev-F011', branch: 'CIVIL', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Prof.+Kiran+Babu&background=06b6d4&color=fff' },
      { user_id: 'F012', name: 'Dr. Lakshmi Devi', email: 'lakshmi12@college.com', password: await hash('fac012'), role: 'Faculty', faculty_id: 'F012', device_id: 'dev-F012', branch: 'CIVIL', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Dr.+Lakshmi+Devi&background=a855f7&color=fff' },
      { user_id: 'F013', name: 'Prof. Ajay Sharma', email: 'ajay13@college.com', password: await hash('fac013'), role: 'Faculty', faculty_id: 'F013', device_id: 'dev-F013', branch: 'EEE', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Prof.+Ajay+Sharma&background=d946ef&color=fff' },
      { user_id: 'F014', name: 'Dr. Pooja Verma', email: 'pooja14@college.com', password: await hash('fac014'), role: 'Faculty', faculty_id: 'F014', device_id: 'dev-F014', branch: 'EEE', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Dr.+Pooja+Verma&background=f43f5e&color=fff' },
      { user_id: 'F015', name: 'Prof. Naveen Reddy', email: 'naveen15@college.com', password: await hash('fac015'), role: 'Faculty', faculty_id: 'F015', device_id: 'dev-F015', branch: 'EEE', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Prof.+Naveen+Reddy&background=10b981&color=fff' },
      { user_id: 'F016', name: 'Dr. Divya Shah', email: 'divya16@college.com', password: await hash('fac016'), role: 'Faculty', faculty_id: 'F016', device_id: 'dev-F016', branch: 'CSE', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Dr.+Divya+Shah&background=3b82f6&color=fff' },
      { user_id: 'F017', name: 'Prof. Harish Kumar', email: 'harish17@college.com', password: await hash('fac017'), role: 'Faculty', faculty_id: 'F017', device_id: 'dev-F017', branch: 'ECE', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Prof.+Harish+Kumar&background=f59e0b&color=fff' },
      { user_id: 'F018', name: 'Dr. Rekha Devi', email: 'rekha18@college.com', password: await hash('fac018'), role: 'Faculty', faculty_id: 'F018', device_id: 'dev-F018', branch: 'MECHANICAL', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Dr.+Rekha+Devi&background=ef4444&color=fff' },
      { user_id: 'F019', name: 'Prof. Tarun Joshi', email: 'tarun19@college.com', password: await hash('fac019'), role: 'Faculty', faculty_id: 'F019', device_id: 'dev-F019', branch: 'CIVIL', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Prof.+Tarun+Joshi&background=8b5cf6&color=fff' },
      { user_id: 'F020', name: 'Dr. Asha Menon', email: 'asha20@college.com', password: await hash('fac020'), role: 'Faculty', faculty_id: 'F020', device_id: 'dev-F020', branch: 'EEE', designation: 'Professor', photo_url: 'https://ui-avatars.com/api/?name=Dr.+Asha+Menon&background=ec4899&color=fff' },
    ];
    const faculties = await User.insertMany(facultyData);
    console.log('✅ 20 Faculty members created.');

    // ── STUDENTS (40) ──────────────────────────
    const studentData = [
      { user_id: 'S001', name: 'Rahul Sharma', email: 'rahul1@mail.com', password: await hash('pass001'), role: 'Student', student_id: 'S001', device_id: 'dev-S001', branch: 'CSE', year: 1, photo_url: 'https://ui-avatars.com/api/?name=Rahul+Sharma&background=6366F1&color=fff' },
      { user_id: 'S002', name: 'Anjali Verma', email: 'anjali2@mail.com', password: await hash('pass002'), role: 'Student', student_id: 'S002', device_id: 'dev-S002', branch: 'ECE', year: 2, photo_url: 'https://ui-avatars.com/api/?name=Anjali+Verma&background=ec4899&color=fff' },
      { user_id: 'S003', name: 'Vikram Reddy', email: 'vikram3@mail.com', password: await hash('pass003'), role: 'Student', student_id: 'S003', device_id: 'dev-S003', branch: 'MECHANICAL', year: 3, photo_url: 'https://ui-avatars.com/api/?name=Vikram+Reddy&background=10b981&color=fff' },
      { user_id: 'S004', name: 'Sneha Patel', email: 'sneha4@mail.com', password: await hash('pass004'), role: 'Student', student_id: 'S004', device_id: 'dev-S004', branch: 'CIVIL', year: 4, photo_url: 'https://ui-avatars.com/api/?name=Sneha+Patel&background=3b82f6&color=fff' },
      { user_id: 'S005', name: 'Arjun Kumar', email: 'arjun5@mail.com', password: await hash('pass005'), role: 'Student', student_id: 'S005', device_id: 'dev-S005', branch: 'EEE', year: 1, photo_url: 'https://ui-avatars.com/api/?name=Arjun+Kumar&background=f59e0b&color=fff' },
      { user_id: 'S006', name: 'Priya Singh', email: 'priya6@mail.com', password: await hash('pass006'), role: 'Student', student_id: 'S006', device_id: 'dev-S006', branch: 'CSM', year: 2, photo_url: 'https://ui-avatars.com/api/?name=Priya+Singh&background=6366F1&color=fff' },
      { user_id: 'S007', name: 'Kiran Rao', email: 'kiran7@mail.com', password: await hash('pass007'), role: 'Student', student_id: 'S007', device_id: 'dev-S007', branch: 'CSN', year: 3, photo_url: 'https://ui-avatars.com/api/?name=Kiran+Rao&background=ec4899&color=fff' },
      { user_id: 'S008', name: 'Neha Gupta', email: 'neha8@mail.com', password: await hash('pass008'), role: 'Student', student_id: 'S008', device_id: 'dev-S008', branch: 'CSD', year: 4, photo_url: 'https://ui-avatars.com/api/?name=Neha+Gupta&background=10b981&color=fff' },
      { user_id: 'S009', name: 'Rohit Das', email: 'rohit9@mail.com', password: await hash('pass009'), role: 'Student', student_id: 'S009', device_id: 'dev-S009', branch: 'CSE', year: 2, photo_url: 'https://ui-avatars.com/api/?name=Rohit+Das&background=3b82f6&color=fff' },
      { user_id: 'S010', name: 'Meena Iyer', email: 'meena10@mail.com', password: await hash('pass010'), role: 'Student', student_id: 'S010', device_id: 'dev-S010', branch: 'ECE', year: 1, photo_url: 'https://ui-avatars.com/api/?name=Meena+Iyer&background=f59e0b&color=fff' },
      { user_id: 'S011', name: 'Suresh Babu', email: 'suresh11@mail.com', password: await hash('pass011'), role: 'Student', student_id: 'S011', device_id: 'dev-S011', branch: 'CIVIL', year: 3, photo_url: 'https://ui-avatars.com/api/?name=Suresh+Babu&background=6366F1&color=fff' },
      { user_id: 'S012', name: 'Kavya Nair', email: 'kavya12@mail.com', password: await hash('pass012'), role: 'Student', student_id: 'S012', device_id: 'dev-S012', branch: 'MECHANICAL', year: 4, photo_url: 'https://ui-avatars.com/api/?name=Kavya+Nair&background=ec4899&color=fff' },
      { user_id: 'S013', name: 'Naveen Kumar', email: 'naveen13@mail.com', password: await hash('pass013'), role: 'Student', student_id: 'S013', device_id: 'dev-S013', branch: 'EEE', year: 2, photo_url: 'https://ui-avatars.com/api/?name=Naveen+Kumar&background=10b981&color=fff' },
      { user_id: 'S014', name: 'Pooja Rani', email: 'pooja14@mail.com', password: await hash('pass014'), role: 'Student', student_id: 'S014', device_id: 'dev-S014', branch: 'CSM', year: 1, photo_url: 'https://ui-avatars.com/api/?name=Pooja+Rani&background=3b82f6&color=fff' },
      { user_id: 'S015', name: 'Ajay Singh', email: 'ajay15@mail.com', password: await hash('pass015'), role: 'Student', student_id: 'S015', device_id: 'dev-S015', branch: 'CSN', year: 4, photo_url: 'https://ui-avatars.com/api/?name=Ajay+Singh&background=f59e0b&color=fff' },
      { user_id: 'S016', name: 'Divya Shah', email: 'divya16@mail.com', password: await hash('pass016'), role: 'Student', student_id: 'S016', device_id: 'dev-S016', branch: 'CSD', year: 3, photo_url: 'https://ui-avatars.com/api/?name=Divya+Shah&background=6366F1&color=fff' },
      { user_id: 'S017', name: 'Mohan Krishna', email: 'mohan17@mail.com', password: await hash('pass017'), role: 'Student', student_id: 'S017', device_id: 'dev-S017', branch: 'CSE', year: 4, photo_url: 'https://ui-avatars.com/api/?name=Mohan+Krishna&background=ec4899&color=fff' },
      { user_id: 'S018', name: 'Rekha Devi', email: 'rekha18@mail.com', password: await hash('pass018'), role: 'Student', student_id: 'S018', device_id: 'dev-S018', branch: 'ECE', year: 3, photo_url: 'https://ui-avatars.com/api/?name=Rekha+Devi&background=10b981&color=fff' },
      { user_id: 'S019', name: 'Tarun Joshi', email: 'tarun19@mail.com', password: await hash('pass019'), role: 'Student', student_id: 'S019', device_id: 'dev-S019', branch: 'CIVIL', year: 2, photo_url: 'https://ui-avatars.com/api/?name=Tarun+Joshi&background=3b82f6&color=fff' },
      { user_id: 'S020', name: 'Asha Menon', email: 'asha20@mail.com', password: await hash('pass020'), role: 'Student', student_id: 'S020', device_id: 'dev-S020', branch: 'MECHANICAL', year: 1, photo_url: 'https://ui-avatars.com/api/?name=Asha+Menon&background=f59e0b&color=fff' },
      { user_id: 'S021', name: 'Deepak Yadav', email: 'deepak21@mail.com', password: await hash('pass021'), role: 'Student', student_id: 'S021', device_id: 'dev-S021', branch: 'EEE', year: 3, photo_url: 'https://ui-avatars.com/api/?name=Deepak+Yadav&background=6366F1&color=fff' },
      { user_id: 'S022', name: 'Ritu Kapoor', email: 'ritu22@mail.com', password: await hash('pass022'), role: 'Student', student_id: 'S022', device_id: 'dev-S022', branch: 'CSM', year: 4, photo_url: 'https://ui-avatars.com/api/?name=Ritu+Kapoor&background=ec4899&color=fff' },
      { user_id: 'S023', name: 'Gopal Reddy', email: 'gopal23@mail.com', password: await hash('pass023'), role: 'Student', student_id: 'S023', device_id: 'dev-S023', branch: 'CSN', year: 1, photo_url: 'https://ui-avatars.com/api/?name=Gopal+Reddy&background=10b981&color=fff' },
      { user_id: 'S024', name: 'Shalini Mishra', email: 'shalini24@mail.com', password: await hash('pass024'), role: 'Student', student_id: 'S024', device_id: 'dev-S024', branch: 'CSD', year: 2, photo_url: 'https://ui-avatars.com/api/?name=Shalini+Mishra&background=3b82f6&color=fff' },
      { user_id: 'S025', name: 'Manish Jain', email: 'manish25@mail.com', password: await hash('pass025'), role: 'Student', student_id: 'S025', device_id: 'dev-S025', branch: 'CSE', year: 3, photo_url: 'https://ui-avatars.com/api/?name=Manish+Jain&background=f59e0b&color=fff' },
      { user_id: 'S026', name: 'Lakshmi Devi', email: 'lakshmi26@mail.com', password: await hash('pass026'), role: 'Student', student_id: 'S026', device_id: 'dev-S026', branch: 'ECE', year: 4, photo_url: 'https://ui-avatars.com/api/?name=Lakshmi+Devi&background=6366F1&color=fff' },
      { user_id: 'S027', name: 'Harish Kumar', email: 'harish27@mail.com', password: await hash('pass027'), role: 'Student', student_id: 'S027', device_id: 'dev-S027', branch: 'CIVIL', year: 1, photo_url: 'https://ui-avatars.com/api/?name=Harish+Kumar&background=ec4899&color=fff' },
      { user_id: 'S028', name: 'Sunita Reddy', email: 'sunita28@mail.com', password: await hash('pass028'), role: 'Student', student_id: 'S028', device_id: 'dev-S028', branch: 'MECHANICAL', year: 2, photo_url: 'https://ui-avatars.com/api/?name=Sunita+Reddy&background=10b981&color=fff' },
      { user_id: 'S029', name: 'Vinay Kulkarni', email: 'vinay29@mail.com', password: await hash('pass029'), role: 'Student', student_id: 'S029', device_id: 'dev-S029', branch: 'EEE', year: 4, photo_url: 'https://ui-avatars.com/api/?name=Vinay+Kulkarni&background=3b82f6&color=fff' },
      { user_id: 'S030', name: 'Bhavana Shetty', email: 'bhavana30@mail.com', password: await hash('pass030'), role: 'Student', student_id: 'S030', device_id: 'dev-S030', branch: 'CSM', year: 3, photo_url: 'https://ui-avatars.com/api/?name=Bhavana+Shetty&background=f59e0b&color=fff' },
      { user_id: 'S031', name: 'Ramesh Gupta', email: 'ramesh31@mail.com', password: await hash('pass031'), role: 'Student', student_id: 'S031', device_id: 'dev-S031', branch: 'CSN', year: 2, photo_url: 'https://ui-avatars.com/api/?name=Ramesh+Gupta&background=6366F1&color=fff' },
      { user_id: 'S032', name: 'Anil Naidu', email: 'anil32@mail.com', password: await hash('pass032'), role: 'Student', student_id: 'S032', device_id: 'dev-S032', branch: 'CSD', year: 1, photo_url: 'https://ui-avatars.com/api/?name=Anil+Naidu&background=ec4899&color=fff' },
      { user_id: 'S033', name: 'Tejaswini Rao', email: 'tejas33@mail.com', password: await hash('pass033'), role: 'Student', student_id: 'S033', device_id: 'dev-S033', branch: 'CSE', year: 2, photo_url: 'https://ui-avatars.com/api/?name=Tejaswini+Rao&background=10b981&color=fff' },
      { user_id: 'S034', name: 'Pavan Kumar', email: 'pavan34@mail.com', password: await hash('pass034'), role: 'Student', student_id: 'S034', device_id: 'dev-S034', branch: 'ECE', year: 3, photo_url: 'https://ui-avatars.com/api/?name=Pavan+Kumar&background=3b82f6&color=fff' },
      { user_id: 'S035', name: 'Karthik Reddy', email: 'karthik35@mail.com', password: await hash('pass035'), role: 'Student', student_id: 'S035', device_id: 'dev-S035', branch: 'CIVIL', year: 4, photo_url: 'https://ui-avatars.com/api/?name=Karthik+Reddy&background=f59e0b&color=fff' },
      { user_id: 'S036', name: 'Swathi Iyer', email: 'swathi36@mail.com', password: await hash('pass036'), role: 'Student', student_id: 'S036', device_id: 'dev-S036', branch: 'MECHANICAL', year: 3, photo_url: 'https://ui-avatars.com/api/?name=Swathi+Iyer&background=6366F1&color=fff' },
      { user_id: 'S037', name: 'Nikhil Sharma', email: 'nikhil37@mail.com', password: await hash('pass037'), role: 'Student', student_id: 'S037', device_id: 'dev-S037', branch: 'EEE', year: 1, photo_url: 'https://ui-avatars.com/api/?name=Nikhil+Sharma&background=ec4899&color=fff' },
      { user_id: 'S038', name: 'Aditi Singh', email: 'aditi38@mail.com', password: await hash('pass038'), role: 'Student', student_id: 'S038', device_id: 'dev-S038', branch: 'CSM', year: 2, photo_url: 'https://ui-avatars.com/api/?name=Aditi+Singh&background=10b981&color=fff' },
      { user_id: 'S039', name: 'Prakash Naik', email: 'prakash39@mail.com', password: await hash('pass039'), role: 'Student', student_id: 'S039', device_id: 'dev-S039', branch: 'CSN', year: 4, photo_url: 'https://ui-avatars.com/api/?name=Prakash+Naik&background=3b82f6&color=fff' },
      { user_id: 'S040', name: 'Varsha Pillai', email: 'varsha40@mail.com', password: await hash('pass040'), role: 'Student', student_id: 'S040', device_id: 'dev-S040', branch: 'CSD', year: 3, photo_url: 'https://ui-avatars.com/api/?name=Varsha+Pillai&background=f59e0b&color=fff' },
    ];
    const students = await User.insertMany(studentData);
    console.log(`✅ 40 Students created.`);

    // ── CORE SUBJECTS (96) ───────────────────
    const branchNames = ['CSE', 'CSN', 'CSM', 'CSD', 'ECE', 'MECHANICAL', 'CIVIL', 'EEE'];
    const subjectsToCreate = [];
    
    // Realistic Subject Name Map
    const subjectMap = {
      'CSE': [
        ['C Programming', 'Digital Logic', 'Mathematics-I'], // Y1
        ['Data Structures', 'DBMS', 'Computer Organization'], // Y2
        ['Operating Systems', 'Networks', 'Machine Learning'], // Y3
        ['Cloud Computing', 'Cyber Security', 'DevOps'] // Y4
      ],
      'CSN': [
        ['C Programming', 'Digital Logic', 'Mathematics-I'], // Y1
        ['Data Structures', 'DBMS', 'Network Security'], // Y2
        ['Operating Systems', 'Cryptography', 'Cyber Law'], // Y3
        ['Ethical Hacking', 'Cloud Security', 'IoT Security'] // Y4
      ],
      'CSM': [
        ['C Programming', 'Digital Logic', 'Mathematics-I'], // Y1
        ['Data Structures', 'DBMS', 'AI Fundamentals'], // Y2
        ['Operating Systems', 'Machine Learning', 'Neural Networks'], // Y3
        ['Deep Learning', 'Computer Vision', 'NLP'] // Y4
      ],
      'CSD': [
        ['C Programming', 'Digital Logic', 'Mathematics-I'], // Y1
        ['Data Structures', 'DBMS', 'Data Science Basics'], // Y2
        ['Operating Systems', 'Big Data', 'Data Mining'], // Y3
        ['Predictive Analytics', 'Data Visualization', 'Business Intel'] // Y4
      ],
      'ECE': [
        ['Network Analysis', 'Electronic Devices', 'Engineering Physics'], // Y1
        ['Signals & Systems', 'Digital Electronics', 'Analog Circuits'], // Y2
        ['Microprocessors', 'VLSI Design', 'Communication Systems'], // Y3
        ['Embedded Systems', 'Optical Networks', 'Satellite Comm'] // Y4
      ],
      'MECHANICAL': [
        ['Eng. Mechanics', 'Thermodynamics', 'Material Science'], // Y1
        ['Fluid Mechanics', 'Solid Mechanics', 'Manufacturing Tech'], // Y2
        ['Heat Transfer', 'Machine Design', 'Dynamics of Machinery'], // Y3
        ['CAD/CAM', 'Mechatronics', 'Automobile Engineering'] // Y4
      ],
      'CIVIL': [
        ['Eng. Physics', 'Surveying-I', 'Building Materials'], // Y1
        ['Fluid Mechanics', 'Strength of Materials', 'Surveying-II'], // Y2
        ['Structural Analysis', 'Geotechnical Eng.', 'Hydraulic Eng.'], // Y3
        ['Design of Steel', 'Construction Mgmt', 'Transportation Eng'] // Y4
      ],
      'EEE': [
        ['Maths-I', 'Basic Electrical', 'Eng. Chemistry'], // Y1
        ['Power Systems-I', 'Electrical Machines', 'Control Systems'], // Y2
        ['Power Electronics', 'Electromagnetic Fields', 'Measurements'], // Y3
        ['Renewable Energy', 'High Voltage Eng.', 'Smart Grids'] // Y4
      ]
    };

    for (const branch of branchNames) {
      for (let year = 1; year <= 4; year++) {
        const branchSubjects = subjectMap[branch][year-1];
        for (let i = 0; i < 3; i++) {
          subjectsToCreate.push({
            subject_id: `${branch}-${year}0${i + 1}`,
            subject_code: `${branch}-${year}0${i + 1}`,
            subject_name: branchSubjects[i],
            class_time: i === 0 ? '09:00 AM - 10:30 AM' : i === 1 ? '11:00 AM - 12:30 PM' : '02:00 PM - 03:30 PM',
            branch: branch,
            year: year,
            semester: year % 2 === 0 ? 'Spring' : 'Fall',
            faculty_id: faculties[i % faculties.length]._id, // Rotating faculty
            latitude: 12.9716,
            longitude: 77.5946,
            radius: 40
          });
        }
      }
    }

    const createdSubjects = await Subject.insertMany(subjectsToCreate);
    console.log(`✅ ${createdSubjects.length} Subjects created across all branches.`);

    // ── ENROLL STUDENTS ──────────────────────
    const enrollments = [];
    students.forEach((student, sIdx) => {
      // Enroll each student in 5 subjects of their matching branch (pseudo-realistic)
      const studentBranch = student.branch;
      const studentYear = student.year;
      const matchingSubjects = createdSubjects.filter(sub => sub.branch === studentBranch && sub.year === studentYear);
      
      matchingSubjects.forEach((sub, subIdx) => {
        enrollments.push({
          enrollment_id: `ENR-${student.user_id}-${sub.subject_code}`,
          student_id: student._id,
          subject_id: sub._id,
          semester_year: `${sub.semester} 2026`
        });
      });
    });

    await Enrollment.insertMany(enrollments);
    console.log(`✅ ${enrollments.length} Student enrollments created.`);

    console.log('\n🌟 RESET COMPLETE 🌟');
    console.log('Unique passwords generated for users (e.g. admin1pass, faculty1pass, student1pass).\n');
  } catch (error) {
    console.error('❌ Reset error:', error.message);
    throw error; // Let the caller handle failure
  }
};

// Check if running directly via "node seed.js"
import { fileURLToPath } from 'url';
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.env.MONGO_URI) {
    mongoose.connect(process.env.MONGO_URI)
      .then(async () => {
        await seedDB();
        process.exit(0);
      })
      .catch(err => {
        console.error(err);
        process.exit(1);
      });
  } else {
    console.log('No MONGO_URI found in .env');
    process.exit(1);
  }
}

export default seedDB;
