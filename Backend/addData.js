const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/portfolio')
  .then(async () => {
    console.log('Connected to MongoDB');
    
    const { details } = require('./src/models/Schema.js');
    
    // Clear existing data
    await details.deleteMany({});
    
    await details.create({
      name: 'Mayant',
      titles: ['Web Developer', 'React Enthusiast'],
      about: 'I am a passionate web developer crafting modern, responsive, and user-friendly web experiences.',
      email: 'mayant@example.com',
      phone: 1234567890,
      address: 'India',
      github: 'https://github.com/mayant',
      linkedin: 'https://linkedin.com/in/mayant',
      services: ['Web Development', 'UI/UX Design', 'Full Stack Development'],
      skills: [
        { name: 'Frontend', skill: ['React', 'HTML', 'CSS', 'JavaScript', 'Tailwind'] },
        { name: 'Backend', skill: ['Node.js', 'Express', 'MongoDB'] },
        { name: 'Tools', skill: ['Git', 'VS Code', 'Postman'] }
      ],
      projects: [
        {
          name: 'Portfolio Website',
          desc: 'A modern portfolio website with admin panel',
          tech: ['React', 'Tailwind', 'Node.js', 'MongoDB'],
          features: ['Responsive Design', 'Dark Mode', 'Admin Panel', 'CRUD Operations'],
          links: [
            { name: 'GitHub', url: 'https://github.com/mayant/portfolio' },
            { name: 'Live', url: 'https://mayantportfolio.com' }
          ]
        },
        {
          name: 'E-Commerce App',
          desc: 'Full-featured e-commerce application',
          tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
          features: ['Shopping Cart', 'Payment Gateway', 'Admin Dashboard'],
          links: [
            { name: 'GitHub', url: 'https://github.com/mayant/ecommerce' }
          ]
        }
      ],
      education: [
        {
          institution: 'ABC University',
          degree: 'B.Tech in Computer Science',
          from: new Date('2020-01-01'),
          to: new Date('2024-01-01'),
          cgpa: 8.5
        }
      ],
      experience: [
        {
          title: 'Web Developer',
          company: 'Tech Company',
          from: new Date('2024-01-01'),
          to: new Date(),
          details: ['Built responsive websites', 'Worked with React', 'Collaborated with team']
        }
      ],
      coding_profiles: [
        {
          name: 'LeetCode',
          url: 'https://leetcode.com/mayant',
          achievements: ['Solved 100+ problems', 'Rated 1500+']
        },
        {
          name: 'GitHub',
          url: 'https://github.com/mayant',
          achievements: ['50+ repositories', '1000+ commits']
        }
      ],
      certifications: [
        {
          name: 'React - The Complete Guide',
          issuer: 'Udemy',
          date: new Date('2023-06-01'),
          link: 'https://udemy.com/certificate/react-complete'
        },
        {
          name: 'Full Stack Web Development',
          issuer: 'Coursera',
          date: new Date('2023-12-01'),
          link: 'https://coursera.org/certificate/fullstack'
        }
      ],
      softskills: ['Communication', 'Teamwork', 'Problem Solving', 'Time Management']
    });
    
    console.log('Data added successfully!');
    mongoose.disconnect();
  })
  .catch(err => console.error(err));
