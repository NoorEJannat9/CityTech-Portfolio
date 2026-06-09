require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth',     require('./routes/auth'));
app.use('/api/projects', require('./routes/projects'));
app.use('/api/services', require('./routes/services'));
app.use('/api/team',     require('./routes/team'));
app.use('/api/contact',  require('./routes/contact'));
app.use('/api/stats',    require('./routes/stats'));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', timestamp: new Date() }));

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('✅ MongoDB Connected');
    await seedDatabase();
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ MongoDB Connection Error:', err);
    process.exit(1);
  });

// Seed initial data if collections are empty
async function seedDatabase() {
  const Project = require('./models/Project');
  const Service = require('./models/Service');
  const TeamMember = require('./models/TeamMember');
  const Stats = require('./models/Stats');

  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany([
      {
        title: 'E-Commerce Platform',
        description: 'A full-featured online store with payment integration, inventory management, and an admin dashboard for a Dhaka-based retailer.',
        category: 'Web Development',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80',
        liveUrl: '#',
        featured: true,
        completedAt: new Date('2024-08-01'),
      },
      {
        title: 'Corporate Rebrand & Website',
        description: 'Complete UI/UX redesign and development for a leading logistics company, improving user engagement by 65%.',
        category: 'UI/UX Design',
        technologies: ['Figma', 'React', 'Tailwind CSS'],
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
        liveUrl: '#',
        featured: true,
        completedAt: new Date('2024-06-15'),
      },
      {
        title: 'School Management System',
        description: 'A comprehensive ERP system for a network of schools covering admissions, attendance, results, and fee management.',
        category: 'Software Development',
        technologies: ['Laravel', 'MySQL', 'Vue.js'],
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80',
        liveUrl: '#',
        featured: true,
        completedAt: new Date('2024-03-20'),
      },
      {
        title: 'Digital Marketing Dashboard',
        description: 'Real-time analytics and campaign management dashboard for a marketing agency managing 40+ clients.',
        category: 'Web Development',
        technologies: ['React', 'Chart.js', 'Node.js', 'PostgreSQL'],
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
        liveUrl: '#',
        featured: false,
        completedAt: new Date('2023-12-10'),
      },
      {
        title: 'Hospital Appointment App',
        description: 'Mobile-first web app allowing patients to book, track, and manage medical appointments online.',
        category: 'Web Development',
        technologies: ['React', 'Node.js', 'MongoDB', 'Twilio'],
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
        liveUrl: '#',
        featured: false,
        completedAt: new Date('2023-10-05'),
      },
      {
        title: 'SEO & Traffic Growth',
        description: 'Six-month SEO campaign for a local business, resulting in 300% organic traffic increase and top-3 ranking for 25 keywords.',
        category: 'SEO',
        technologies: ['SEMrush', 'Google Analytics', 'Ahrefs'],
        image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8f2c2a7?w=800&q=80',
        liveUrl: '#',
        featured: false,
        completedAt: new Date('2023-09-01'),
      },
    ]);
    console.log('🌱 Projects seeded');
  }

  const serviceCount = await Service.countDocuments();
  if (serviceCount === 0) {
    await Service.insertMany([
      { title: 'Web Design & Development', description: 'Responsive, modern websites built with the latest frameworks. From landing pages to complex web applications.', icon: 'Monitor', order: 1 },
      { title: 'UI/UX Design', description: 'User-centered design that improves engagement and satisfaction. Wireframes, prototypes, and pixel-perfect final designs.', icon: 'Palette', order: 2 },
      { title: 'Software Development', description: 'Custom software tailored to your business workflows — scalable, maintainable, and built to last.', icon: 'Code2', order: 3 },
      { title: 'Domain & Hosting', description: 'Reliable domain registration and high-performance hosting solutions with 99.9% uptime guarantee.', icon: 'Server', order: 4 },
      { title: 'SEO Optimization', description: 'Data-driven SEO strategies that improve rankings, increase organic traffic, and grow your business.', icon: 'TrendingUp', order: 5 },
      { title: 'Digital Marketing', description: 'Targeted campaigns across social, search, and display channels that convert visitors to loyal customers.', icon: 'Megaphone', order: 6 },
      { title: 'IT Training', description: 'Practical, NSDA-certified and private courses in web development, graphic design, and digital marketing.', icon: 'GraduationCap', order: 7 },
      { title: 'Freelancing Mentorship', description: 'Expert guidance on building a successful freelancing career on Fiverr, Upwork, and international platforms.', icon: 'Users', order: 8 },
    ]);
    console.log('🌱 Services seeded');
  }

  const teamCount = await TeamMember.countDocuments();
  if (teamCount === 0) {
    await TeamMember.insertMany([
      { name: 'Md. Azim Uddin', role: 'Founder & CEO', bio: 'Full-stack developer and entrepreneur with 12+ years of experience building digital products for businesses across Bangladesh.', image: 'https://i.pravatar.cc/300?img=11', skills: ['Leadership', 'Strategy', 'Full Stack Dev'], order: 1 },
      { name: 'Fatema Khanam', role: 'Lead UI/UX Designer', bio: 'Award-winning designer specializing in user-centered interfaces. Believes every pixel should have a purpose.', image: 'https://i.pravatar.cc/300?img=47', skills: ['Figma', 'Prototyping', 'User Research'], order: 2 },
      { name: 'Rakibul Islam', role: 'Backend Developer', bio: 'Node.js and database specialist with a passion for building fast, secure, and scalable APIs.', image: 'https://i.pravatar.cc/300?img=12', skills: ['Node.js', 'MongoDB', 'AWS'], order: 3 },
      { name: 'Nadia Sultana', role: 'Digital Marketing Lead', bio: 'Performance marketer with a track record of 3x ROI for clients in e-commerce, SaaS, and education sectors.', image: 'https://i.pravatar.cc/300?img=48', skills: ['SEO', 'Google Ads', 'Analytics'], order: 4 },
    ]);
    console.log('🌱 Team seeded');
  }

  const statsCount = await Stats.countDocuments();
  if (statsCount === 0) {
    await Stats.create({ projectsCompleted: 250, clientSatisfaction: 98, yearsExperience: 12, happyClients: 180 });
    console.log('🌱 Stats seeded');
  }
}
