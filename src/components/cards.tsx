"use client"
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronRight, Clock, Users, Star, BookOpen, Award, TrendingUp } from 'lucide-react';

const ProjectAcademy = () => {
  const [selectedCategory, setSelectedCategory] = useState('Hardware Projects');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const categories = [
    { name: 'Hardware Projects', icon: Award, count: 12 },
    { name: 'Software Projects', icon: BookOpen, count: 12 },
    { name: 'Artificial Intelligence & Machine Learning', icon: TrendingUp, count: 12 },
    { name: 'MATLAB & Simulink Projects', icon: Star, count: 12 },
    { name: 'Academic Projects', icon: BookOpen, count: 12 },
    { name: 'Domain-Based Projects', icon: Award, count: 12 }
  ];

  const projectData = {
    'Hardware Projects': [
      {
        id: 1,
        title: 'Arduino for Beginners',
        duration: '3 hrs',
        learners: '15K+ learners',
        image: '/images/Arduino-img.jpg',
        category: 'HARDWARE',
        rating: 4.8,
        difficulty: 'Beginner',
        tags: ['Arduino', 'Electronics', 'IoT']
      },
      {
        id: 2,
        title: 'Raspberry Pi Projects',
        duration: '5 hrs',
        learners: '12K+ learners',
        image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?w=400&h=240&fit=crop',
        category: 'HARDWARE',
        rating: 4.7,
        difficulty: 'Intermediate',
        tags: ['Raspberry Pi', 'Linux', 'Sensors']
      },
      {
        id: 3,
        title: 'IoT Device Development',
        duration: '7 hrs',
        learners: '8K+ learners',
        image: 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?w=400&h=240&fit=crop',
        category: 'HARDWARE',
        rating: 4.9,
        difficulty: 'Advanced',
        tags: ['IoT', 'Connectivity', 'Sensors']
      },
      {
        id: 4,
        title: 'PCB Design Fundamentals',
        duration: '4 hrs',
        learners: '6K+ learners',
        image: '/images/pcb-img.jpg',
        category: 'HARDWARE',
        rating: 4.6,
        difficulty: 'Intermediate',
        tags: ['PCB', 'Design', 'Electronics']
      },
      {
        id: 5,
        title: 'Embedded Systems',
        duration: '6 hrs',
        learners: '10K+ learners',
        image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?w=400&h=240&fit=crop',
        category: 'HARDWARE',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['Embedded', 'C/C++', 'Microcontrollers']
      },
      {
        id: 6,
        title: 'Sensor Integration',
        duration: '3.5 hrs',
        learners: '7K+ learners',
        image: 'https://images.pexels.com/photos/159304/network-cable-ethernet-computer-159304.jpeg?w=400&h=240&fit=crop',
        category: 'HARDWARE',
        rating: 4.5,
        difficulty: 'Beginner',
        tags: ['Sensors', 'Data', 'Calibration']
      },
      {
        id: 7,
        title: 'Microcontroller Programming',
        duration: '5.5 hrs',
        learners: '9K+ learners',
        image: 'https://images.pexels.com/photos/159275/macro-focus-cogwheel-gear-159275.jpeg?w=400&h=240&fit=crop',
        category: 'HARDWARE',
        rating: 4.7,
        difficulty: 'Intermediate',
        tags: ['Programming', 'Firmware', 'C']
      },
      {
        id: 8,
        title: 'Home Automation Systems',
        duration: '8 hrs',
        learners: '11K+ learners',
        image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?w=400&h=240&fit=crop',
        category: 'HARDWARE',
        rating: 4.9,
        difficulty: 'Advanced',
        tags: ['Automation', 'Smart Home', 'IoT']
      },
      {
        id: 9,
        title: 'Robotics & Motors',
        duration: '6.5 hrs',
        learners: '13K+ learners',
        image: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?w=400&h=240&fit=crop',
        category: 'HARDWARE',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['Robotics', 'Motors', 'Control']
      },
      {
        id: 10,
        title: 'Wireless Communication',
        duration: '4.5 hrs',
        learners: '8.5K+ learners',
        image: '/images/wireless-img.jpg',
        category: 'HARDWARE',
        rating: 4.6,
        difficulty: 'Intermediate',
        tags: ['Wireless', 'Communication', 'Protocols']
      },
      {
        id: 11,
        title: '3D Printing & Prototyping',
        duration: '7.5 hrs',
        learners: '14K+ learners',
        image: 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?w=400&h=240&fit=crop',
        category: 'HARDWARE',
        rating: 4.7,
        difficulty: 'Beginner',
        tags: ['3D Printing', 'Prototyping', 'Design']
      },
      {
        id: 12,
        title: 'Circuit Analysis & Design',
        duration: '5 hrs',
        learners: '12.5K+ learners',
        image: '/images/circuit-img.jpg',
        category: 'HARDWARE',
        rating: 4.8,
        difficulty: 'Intermediate',
        tags: ['Circuits', 'Analysis', 'Design']
      }
    ],
    'Software Projects': [
      {
        id: 1,
        title: 'Full Stack Web Development',
        duration: '8 hrs',
        learners: '25K+ learners',
        image: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?w=400&h=240&fit=crop',
        category: 'SOFTWARE',
        rating: 4.9,
        difficulty: 'Advanced',
        tags: ['React', 'Node.js', 'Database']
      },
      {
        id: 2,
        title: 'Mobile App Development',
        duration: '6 hrs',
        learners: '18K+ learners',
        image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?w=400&h=240&fit=crop',
        category: 'SOFTWARE',
        rating: 4.8,
        difficulty: 'Intermediate',
        tags: ['React Native', 'Flutter', 'Mobile']
      },
      {
        id: 3,
        title: 'Database Management',
        duration: '5 hrs',
        learners: '14K+ learners',
        image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?w=400&h=240&fit=crop',
        category: 'SOFTWARE',
        rating: 4.6,
        difficulty: 'Intermediate',
        tags: ['SQL', 'NoSQL', 'Database']
      },
      {
        id: 4,
        title: 'API Development',
        duration: '4 hrs',
        learners: '12K+ learners',
        image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?w=400&h=240&fit=crop',
        category: 'SOFTWARE',
        rating: 4.7,
        difficulty: 'Intermediate',
        tags: ['REST', 'GraphQL', 'API']
      },
      {
        id: 5,
        title: 'DevOps & Deployment',
        duration: '7 hrs',
        learners: '16K+ learners',
        image: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?w=400&h=240&fit=crop',
        category: 'SOFTWARE',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['Docker', 'CI/CD', 'AWS']
      },
      {
        id: 6,
        title: 'Cloud Computing',
        duration: '9 hrs',
        learners: '20K+ learners',
        image: 'https://images.pexels.com/photos/1181216/pexels-photo-1181216.jpeg?w=400&h=240&fit=crop',
        category: 'SOFTWARE',
        rating: 4.9,
        difficulty: 'Advanced',
        tags: ['AWS', 'Azure', 'Cloud']
      },
      {
        id: 7,
        title: 'Frontend Frameworks',
        duration: '6.5 hrs',
        learners: '22K+ learners',
        image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?w=400&h=240&fit=crop',
        category: 'SOFTWARE',
        rating: 4.8,
        difficulty: 'Intermediate',
        tags: ['React', 'Vue', 'Angular']
      },
      {
        id: 8,
        title: 'Backend Architecture',
        duration: '8.5 hrs',
        learners: '19K+ learners',
        image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?w=400&h=240&fit=crop',
        category: 'SOFTWARE',
        rating: 4.7,
        difficulty: 'Advanced',
        tags: ['Architecture', 'Scalability', 'Backend']
      },
      {
        id: 9,
        title: 'Testing & QA',
        duration: '5.5 hrs',
        learners: '15K+ learners',
        image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?w=400&h=240&fit=crop',
        category: 'SOFTWARE',
        rating: 4.6,
        difficulty: 'Intermediate',
        tags: ['Testing', 'QA', 'Automation']
      },
      {
        id: 10,
        title: 'Progressive Web Apps',
        duration: '7.5 hrs',
        learners: '17K+ learners',
        image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?w=400&h=240&fit=crop',
        category: 'SOFTWARE',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['PWA', 'Service Workers', 'Web']
      },
      {
        id: 11,
        title: 'Microservices Architecture',
        duration: '9.5 hrs',
        learners: '13K+ learners',
        image: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?w=400&h=240&fit=crop',
        category: 'SOFTWARE',
        rating: 4.9,
        difficulty: 'Advanced',
        tags: ['Microservices', 'Docker', 'Kubernetes']
      },
      {
        id: 12,
        title: 'Software Security',
        duration: '6 hrs',
        learners: '21K+ learners',
        image: 'https://images.pexels.com/photos/1181216/pexels-photo-1181216.jpeg?w=400&h=240&fit=crop',
        category: 'SOFTWARE',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['Security', 'Authentication', 'Encryption']
      }
    ],
    'Artificial Intelligence & Machine Learning': [
      {
        id: 1,
        title: 'Deep Learning Fundamentals',
        duration: '10 hrs',
        learners: '30K+ learners',
        image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?w=400&h=240&fit=crop',
        category: 'AI/ML',
        rating: 4.9,
        difficulty: 'Advanced',
        tags: ['Deep Learning', 'Neural Networks', 'TensorFlow']
      },
      {
        id: 2,
        title: 'Computer Vision Projects',
        duration: '8 hrs',
        learners: '22K+ learners',
        image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?w=400&h=240&fit=crop',
        category: 'AI/ML',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['Computer Vision', 'OpenCV', 'Image Processing']
      },
      {
        id: 3,
        title: 'Natural Language Processing',
        duration: '7 hrs',
        learners: '18K+ learners',
        image: 'https://images.pexels.com/photos/8386641/pexels-photo-8386641.jpeg?w=400&h=240&fit=crop',
        category: 'AI/ML',
        rating: 4.7,
        difficulty: 'Advanced',
        tags: ['NLP', 'Text Processing', 'BERT']
      },
      {
        id: 4,
        title: 'Machine Learning Algorithms',
        duration: '9 hrs',
        learners: '35K+ learners',
        image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?w=400&h=240&fit=crop',
        category: 'AI/ML',
        rating: 4.9,
        difficulty: 'Intermediate',
        tags: ['ML Algorithms', 'scikit-learn', 'Python']
      },
      {
        id: 5,
        title: 'Neural Networks',
        duration: '6 hrs',
        learners: '25K+ learners',
        image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?w=400&h=240&fit=crop',
        category: 'AI/ML',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['Neural Networks', 'Backpropagation', 'PyTorch']
      },
      {
        id: 6,
        title: 'AI Ethics & Governance',
        duration: '4 hrs',
        learners: '12K+ learners',
        image: 'https://images.pexels.com/photos/8386641/pexels-photo-8386641.jpeg?w=400&h=240&fit=crop',
        category: 'AI/ML',
        rating: 4.6,
        difficulty: 'Beginner',
        tags: ['Ethics', 'Governance', 'AI Policy']
      },
      {
        id: 7,
        title: 'Reinforcement Learning',
        duration: '11 hrs',
        learners: '28K+ learners',
        image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?w=400&h=240&fit=crop',
        category: 'AI/ML',
        rating: 4.9,
        difficulty: 'Advanced',
        tags: ['RL', 'Q-Learning', 'Game AI']
      },
      {
        id: 8,
        title: 'Generative AI Models',
        duration: '9.5 hrs',
        learners: '32K+ learners',
        image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?w=400&h=240&fit=crop',
        category: 'AI/ML',
        rating: 4.9,
        difficulty: 'Advanced',
        tags: ['GANs', 'VAEs', 'Generative AI']
      },
      {
        id: 9,
        title: 'Data Mining & Analytics',
        duration: '8.5 hrs',
        learners: '26K+ learners',
        image: 'https://images.pexels.com/photos/8386641/pexels-photo-8386641.jpeg?w=400&h=240&fit=crop',
        category: 'AI/ML',
        rating: 4.7,
        difficulty: 'Intermediate',
        tags: ['Data Mining', 'Analytics', 'Visualization']
      },
      {
        id: 10,
        title: 'AI for Robotics',
        duration: '12 hrs',
        learners: '15K+ learners',
        image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?w=400&h=240&fit=crop',
        category: 'AI/ML',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['Robotics', 'AI', 'Control Systems']
      },
      {
        id: 11,
        title: 'MLOps & Model Deployment',
        duration: '7.5 hrs',
        learners: '24K+ learners',
        image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?w=400&h=240&fit=crop',
        category: 'AI/ML',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['MLOps', 'Deployment', 'Model Management']
      },
      {
        id: 12,
        title: 'Federated Learning',
        duration: '6.5 hrs',
        learners: '14K+ learners',
        image: 'https://images.pexels.com/photos/8386641/pexels-photo-8386641.jpeg?w=400&h=240&fit=crop',
        category: 'AI/ML',
        rating: 4.7,
        difficulty: 'Advanced',
        tags: ['Federated Learning', 'Privacy', 'Distributed AI']
      }
    ],
    'MATLAB & Simulink Projects': [
      {
        id: 1,
        title: 'MATLAB Fundamentals',
        duration: '5 hrs',
        learners: '15K+ learners',
        image: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?w=400&h=240&fit=crop',
        category: 'MATLAB',
        rating: 4.7,
        difficulty: 'Beginner',
        tags: ['MATLAB', 'Basics', 'Programming']
      },
      {
        id: 2,
        title: 'Simulink Modeling',
        duration: '6 hrs',
        learners: '12K+ learners',
        image: 'https://images.pexels.com/photos/159304/network-cable-ethernet-computer-159304.jpeg?w=400&h=240&fit=crop',
        category: 'MATLAB',
        rating: 4.6,
        difficulty: 'Intermediate',
        tags: ['Simulink', 'Modeling', 'Simulation']
      },
      {
        id: 3,
        title: 'Signal Processing',
        duration: '7 hrs',
        learners: '10K+ learners',
        image: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?w=400&h=240&fit=crop',
        category: 'MATLAB',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['Signal Processing', 'FFT', 'Filters']
      },
      {
        id: 4,
        title: 'Control Systems Design',
        duration: '8 hrs',
        learners: '8K+ learners',
        image: 'https://images.pexels.com/photos/159304/network-cable-ethernet-computer-159304.jpeg?w=400&h=240&fit=crop',
        category: 'MATLAB',
        rating: 4.9,
        difficulty: 'Advanced',
        tags: ['Control Systems', 'PID', 'Design']
      },
      {
        id: 5,
        title: 'Image Processing',
        duration: '5.5 hrs',
        learners: '11K+ learners',
        image: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?w=400&h=240&fit=crop',
        category: 'MATLAB',
        rating: 4.7,
        difficulty: 'Intermediate',
        tags: ['Image Processing', 'Computer Vision', 'MATLAB']
      },
      {
        id: 6,
        title: 'Data Analysis & Visualization',
        duration: '6 hrs',
        learners: '14K+ learners',
        image: 'https://images.pexels.com/photos/159304/network-cable-ethernet-computer-159304.jpeg?w=400&h=240&fit=crop',
        category: 'MATLAB',
        rating: 4.6,
        difficulty: 'Beginner',
        tags: ['Data Analysis', 'Visualization', 'Statistics']
      },
      {
        id: 7,
        title: 'Communications Systems',
        duration: '7.5 hrs',
        learners: '9K+ learners',
        image: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?w=400&h=240&fit=crop',
        category: 'MATLAB',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['Communications', 'Modulation', 'DSP']
      },
      {
        id: 8,
        title: 'Power Systems Analysis',
        duration: '9 hrs',
        learners: '7K+ learners',
        image: 'https://images.pexels.com/photos/159304/network-cable-ethernet-computer-159304.jpeg?w=400&h=240&fit=crop',
        category: 'MATLAB',
        rating: 4.7,
        difficulty: 'Advanced',
        tags: ['Power Systems', 'Analysis', 'Grid']
      },
      {
        id: 9,
        title: 'Optimization Techniques',
        duration: '6.5 hrs',
        learners: '13K+ learners',
        image: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?w=400&h=240&fit=crop',
        category: 'MATLAB',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['Optimization', 'Algorithms', 'Mathematical Modeling']
      },
      {
        id: 10,
        title: 'Aerospace Modeling',
        duration: '10 hrs',
        learners: '6K+ learners',
        image: 'https://images.pexels.com/photos/159304/network-cable-ethernet-computer-159304.jpeg?w=400&h=240&fit=crop',
        category: 'MATLAB',
        rating: 4.9,
        difficulty: 'Advanced',
        tags: ['Aerospace', 'Modeling', 'Simulation']
      },
      {
        id: 11,
        title: 'Financial Modeling',
        duration: '5.5 hrs',
        learners: '16K+ learners',
        image: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?w=400&h=240&fit=crop',
        category: 'MATLAB',
        rating: 4.6,
        difficulty: 'Intermediate',
        tags: ['Finance', 'Risk', 'Modeling']
      },
      {
        id: 12,
        title: 'Digital Filters Design',
        duration: '4.5 hrs',
        learners: '12K+ learners',
        image: 'https://images.pexels.com/photos/159304/network-cable-ethernet-computer-159304.jpeg?w=400&h=240&fit=crop',
        category: 'MATLAB',
        rating: 4.7,
        difficulty: 'Advanced',
        tags: ['Digital Filters', 'DSP', 'Signal Processing']
      }
    ],
    'Academic Projects': [
      {
        id: 1,
        title: 'Research Methodology',
        duration: '4 hrs',
        learners: '20K+ learners',
        image: 'https://images.pexels.com/photos/256514/pexels-photo-256514.jpeg?w=400&h=240&fit=crop',
        category: 'ACADEMIC',
        rating: 4.6,
        difficulty: 'Beginner',
        tags: ['Research', 'Methodology', 'Academic']
      },
      {
        id: 2,
        title: 'Thesis Writing',
        duration: '6 hrs',
        learners: '15K+ learners',
        image: 'https://images.pexels.com/photos/261949/pexels-photo-261949.jpeg?w=400&h=240&fit=crop',
        category: 'ACADEMIC',
        rating: 4.7,
        difficulty: 'Intermediate',
        tags: ['Thesis', 'Writing', 'Research']
      },
      {
        id: 3,
        title: 'Statistical Analysis',
        duration: '7 hrs',
        learners: '18K+ learners',
        image: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?w=400&h=240&fit=crop',
        category: 'ACADEMIC',
        rating: 4.8,
        difficulty: 'Intermediate',
        tags: ['Statistics', 'Analysis', 'Data']
      },
      {
        id: 4,
        title: 'Literature Review',
        duration: '3 hrs',
        learners: '12K+ learners',
        image: '/images/',
        category: 'ACADEMIC',
        rating: 4.5,
        difficulty: 'Beginner',
        tags: ['Literature', 'Review', 'Research']
      },
      {
        id: 5,
        title: 'Academic Writing',
        duration: '5 hrs',
        learners: '22K+ learners',
        image: 'https://images.pexels.com/photos/261949/pexels-photo-261949.jpeg?w=400&h=240&fit=crop',
        category: 'ACADEMIC',
        rating: 4.7,
        difficulty: 'Intermediate',
        tags: ['Writing', 'Academic', 'Communication']
      },
      {
        id: 6,
        title: 'Presentation Skills',
        duration: '3.5 hrs',
        learners: '25K+ learners',
        image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?w=400&h=240&fit=crop',
        category: 'ACADEMIC',
        rating: 4.8,
        difficulty: 'Beginner',
        tags: ['Presentation', 'Communication', 'Skills']
      },
      {
        id: 7,
        title: 'Data Collection Methods',
        duration: '5.5 hrs',
        learners: '16K+ learners',
        image: 'https://images.pexels.com/photos/256514/pexels-photo-256514.jpeg?w=400&h=240&fit=crop',
        category: 'ACADEMIC',
        rating: 4.6,
        difficulty: 'Intermediate',
        tags: ['Data Collection', 'Methods', 'Research']
      },
      {
        id: 8,
        title: 'Citation & Referencing',
        duration: '2.5 hrs',
        learners: '28K+ learners',
        image: '/images/refer-img.jpg',
        category: 'ACADEMIC',
        rating: 4.5,
        difficulty: 'Beginner',
        tags: ['Citation', 'Referencing', 'Academic Writing']
      },
      {
        id: 9,
        title: 'Qualitative Research',
        duration: '8 hrs',
        learners: '14K+ learners',
        image: 'https://images.pexels.com/photos/261949/pexels-photo-261949.jpeg?w=400&h=240&fit=crop',
        category: 'ACADEMIC',
        rating: 4.7,
        difficulty: 'Advanced',
        tags: ['Qualitative', 'Research', 'Methods']
      },
      {
        id: 10,
        title: 'Grant Writing',
        duration: '6.5 hrs',
        learners: '11K+ learners',
        image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?w=400&h=240&fit=crop',
        category: 'ACADEMIC',
        rating: 4.6,
        difficulty: 'Advanced',
        tags: ['Grant Writing', 'Funding', 'Proposals']
      },
      {
        id: 11,
        title: 'Conference Preparation',
        duration: '4.5 hrs',
        learners: '19K+ learners',
        image: 'https://images.pexels.com/photos/256514/pexels-photo-256514.jpeg?w=400&h=240&fit=crop',
        category: 'ACADEMIC',
        rating: 4.8,
        difficulty: 'Intermediate',
        tags: ['Conference', 'Presentation', 'Academic']
      },
      {
        id: 12,
        title: 'Peer Review Process',
        duration: '3 hrs',
        learners: '13K+ learners',
        image: '/images/review-img.jpg',
        category: 'ACADEMIC',
        rating: 4.5,
        difficulty: 'Intermediate',
        tags: ['Peer Review', 'Academic', 'Publishing']
      }
    ],
    'Domain-Based Projects': [
      {
        id: 1,
        title: 'Healthcare Analytics',
        duration: '8 hrs',
        learners: '14K+ learners',
        image: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?w=400&h=240&fit=crop',
        category: 'DOMAIN',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['Healthcare', 'Analytics', 'Data Science']
      },
      {
        id: 2,
        title: 'Financial Technology',
        duration: '7 hrs',
        learners: '16K+ learners',
        image: 'https://images.pexels.com/photos/187041/pexels-photo-187041.jpeg?w=400&h=240&fit=crop',
        category: 'DOMAIN',
        rating: 4.7,
        difficulty: 'Advanced',
        tags: ['FinTech', 'Blockchain', 'Finance']
      },
      {
        id: 3,
        title: 'E-commerce Solutions',
        duration: '6 hrs',
        learners: '18K+ learners',
        image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?w=400&h=240&fit=crop',
        category: 'DOMAIN',
        rating: 4.6,
        difficulty: 'Intermediate',
        tags: ['E-commerce', 'Web Development', 'Business']
      },
      {
        id: 4,
        title: 'Manufacturing Systems',
        duration: '9 hrs',
        learners: '10K+ learners',
        image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?w=400&h=240&fit=crop',
        category: 'DOMAIN',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['Manufacturing', 'Automation', 'Industry 4.0']
      },
      {
        id: 5,
        title: 'Smart City Solutions',
        duration: '7.5 hrs',
        learners: '12K+ learners',
        image: 'https://images.pexels.com/photos/2422588/pexels-photo-2422588.jpeg?w=400&h=240&fit=crop',
        category: 'DOMAIN',
        rating: 4.7,
        difficulty: 'Advanced',
        tags: ['Smart City', 'IoT', 'Urban Planning']
      },
      {
        id: 6,
        title: 'Educational Technology',
        duration: '5 hrs',
        learners: '20K+ learners',
        image: 'https://images.pexels.com/photos/256395/pexels-photo-256395.jpeg?w=400&h=240&fit=crop',
        category: 'DOMAIN',
        rating: 4.6,
        difficulty: 'Intermediate',
        tags: ['EdTech', 'Learning', 'Technology']
      },
      {
        id: 7,
        title: 'Supply Chain Management',
        duration: '8.5 hrs',
        learners: '13K+ learners',
        image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?w=400&h=240&fit=crop',
        category: 'DOMAIN',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['Supply Chain', 'Logistics', 'Management']
      },
      {
        id: 8,
        title: 'Environmental Monitoring',
        duration: '6.5 hrs',
        learners: '11K+ learners',
        image: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?w=400&h=240&fit=crop',
        category: 'DOMAIN',
        rating: 4.7,
        difficulty: 'Intermediate',
        tags: ['Environment', 'Monitoring', 'Sustainability']
      },
      {
        id: 9,
        title: 'Digital Marketing Analytics',
        duration: '5.5 hrs',
        learners: '22K+ learners',
        image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?w=400&h=240&fit=crop',
        category: 'DOMAIN',
        rating: 4.6,
        difficulty: 'Intermediate',
        tags: ['Marketing', 'Analytics', 'Digital']
      },
      {
        id: 10,
        title: 'Agriculture Technology',
        duration: '7 hrs',
        learners: '9K+ learners',
        image: 'https://images.pexels.com/photos/2518861/pexels-photo-2518861.jpeg?w=400&h=240&fit=crop',
        category: 'DOMAIN',
        rating: 4.7,
        difficulty: 'Advanced',
        tags: ['AgTech', 'Farming', 'Innovation']
      },
      {
        id: 11,
        title: 'Energy Management Systems',
        duration: '9.5 hrs',
        learners: '8K+ learners',
        image: 'https://images.pexels.com/photos/2422588/pexels-photo-2422588.jpeg?w=400&h=240&fit=crop',
        category: 'DOMAIN',
        rating: 4.8,
        difficulty: 'Advanced',
        tags: ['Energy', 'Management', 'Renewable']
      },
      {
        id: 12,
        title: 'Transportation & Logistics',
        duration: '6 hrs',
        learners: '15K+ learners',
        image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?w=400&h=240&fit=crop',
        category: 'DOMAIN',
        rating: 4.6,
        difficulty: 'Intermediate',
        tags: ['Transportation', 'Logistics', 'Optimization']
      }
    ]
  };

  const LoadingSpinner = () => (
    <motion.div
      className="flex items-center justify-center min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="w-16 h-16 border-4 border-gray-300 border-t-blue-600 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </motion.div>
  );

  const ProjectCard = ({ project, index }) => {
    const cardRef = React.useRef(null);
    const isInView = useInView(cardRef, { once: true, margin: "-100px" });

    const getDifficultyColor = (difficulty) => {
      switch (difficulty) {
        case 'Beginner': return 'bg-green-100 text-green-800';
        case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
        case 'Advanced': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
      }
    };

    return (
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.9 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        whileHover={{ 
          scale: 1.03, 
          y: -8,
          transition: { duration: 0.3, ease: "easeOut" }
        }}
        className="group relative bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col h-full"
      >
        {/* Image Container with Overlay */}
        <div className="relative overflow-hidden">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
            whileHover={{ scale: 1.1 }}
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Category Badge */}
          <motion.div
            className="absolute top-3 right-3"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
          >
            <span className="bg-black/80 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full">
              {project.category}
            </span>
          </motion.div>

          {/* Difficulty Badge */}
          <motion.div
            className="absolute top-3 left-3"
            initial={{ scale: 0, x: -20 }}
            animate={{ scale: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.4, duration: 0.5 }}
          >
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${getDifficultyColor(project.difficulty)}`}>
              {project.difficulty}
            </span>
          </motion.div>
        </div>
        
        {/* Content */}
        <div className="p-6 flex flex-col flex-grow">
          <motion.h3 
            className="font-bold text-lg mb-3 text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ delay: index * 0.1 + 0.5, duration: 0.4 }}
          >
            {project.title}
          </motion.h3>
          
          {/* Rating */}
          <motion.div 
            className="flex items-center mb-3"
            initial={{ opacity: 0, x: -10 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
            transition={{ delay: index * 0.1 + 0.6, duration: 0.4 }}
          >
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: index * 0.1 + 0.7 + i * 0.05, duration: 0.3 }}
                >
                  <Star 
                    size={14} 
                    className={i < Math.floor(project.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'} 
                  />
                </motion.div>
              ))}
              <span className="ml-2 text-sm font-medium text-gray-700">{project.rating}</span>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div 
            className="flex items-center text-sm text-gray-600 mb-4 space-x-4"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ delay: index * 0.1 + 0.7, duration: 0.4 }}
          >
            <div className="flex items-center">
              <Clock size={14} className="mr-1 text-blue-500" />
              {project.duration}
            </div>
            <div className="flex items-center">
              <Users size={14} className="mr-1 text-green-500" />
              {project.learners}
            </div>
          </motion.div>

          {/* Tags */}
          <motion.div 
            className="flex flex-wrap gap-2 mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ delay: index * 0.1 + 0.8, duration: 0.4 }}
          >
            {project.tags.slice(0, 2).map((tag, tagIndex) => (
              <motion.span
                key={tag}
                className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full font-medium hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.9 + tagIndex * 0.05, duration: 0.3 }}
                whileHover={{ scale: 1.05 }}
              >
                {tag}
              </motion.span>
            ))}
            {project.tags.length > 2 && (
              <span className="text-xs text-gray-500 px-2 py-1">
                +{project.tags.length - 2} more
              </span>
            )}
          </motion.div>
          
          {/* Button - Pushed to bottom with margin-top auto */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl group-hover:shadow-blue-500/25"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: index * 0.1 + 1, duration: 0.4 }}
          >
            <span className="flex items-center justify-center">
              View Project
              <motion.div
                className="ml-2"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronRight size={16} />
              </motion.div>
            </span>
          </motion.button>
        </div>
      </motion.div>
    );
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col xl:flex-row gap-8">
          {/* Enhanced Sidebar */}
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="xl:w-80 w-full xl:sticky xl:top-8 xl:self-start"
          >
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-white/20">
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <h3 className="text-sm font-semibold uppercase tracking-wide mb-4 text-gray-500">
                  Choose From
                </h3>
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Industry-relevant Projects
                </h2>
              </motion.div>
              
              <nav className="space-y-3">
                {categories.map((category, index) => {
                  const IconComponent = category.icon;
                  return (
                    <motion.button
                      key={category.name}
                      onClick={() => setSelectedCategory(category.name)}
                      className={`w-full flex items-center justify-between p-4 rounded-2xl text-left transition-all duration-300 font-medium group ${
                        selectedCategory === category.name
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                          : 'hover:bg-gray-100 text-gray-700 hover:shadow-md'
                      }`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
                      whileHover={{ x: 6, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center">
                        <IconComponent size={20} className="mr-3" />
                        <div>
                          <span className="block">{category.name}</span>
                          <span className={`text-xs ${
                            selectedCategory === category.name ? 'text-blue-100' : 'text-gray-500'
                          }`}>
                            {category.count} projects
                          </span>
                        </div>
                      </div>
                      <motion.div
                        animate={{ rotate: selectedCategory === category.name ? 90 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronRight size={18} />
                      </motion.div>
                    </motion.button>
                  );
                })}
              </nav>
            </div>
          </motion.div>

          {/* Enhanced Main Content */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  <div>
                    <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-2">
                      Popular Projects
                    </h2>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                      {selectedCategory}
                    </h1>
                  </div>
                  <motion.div
                    className="mt-4 sm:mt-0"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      {projectData[selectedCategory]?.length || 0} Projects Available
                    </span>
                  </motion.div>
                </motion.div>

                {/* Enhanced Grid */}
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  {projectData[selectedCategory]?.map((project, index) => (
                    <ProjectCard key={`${selectedCategory}-${project.id}`} project={project} index={index} />
                  ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectAcademy;