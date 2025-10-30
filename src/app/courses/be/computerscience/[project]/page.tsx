'use client';

import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  Code2, 
  Database, 
  Zap, 
  Shield, 
  Star, 
  CheckCircle, 
  ArrowRight,
  Play,
  Github,
  Download,
  Users,
  Clock,
  Award,
  TrendingUp,
  Smartphone,
  Monitor,
  Tablet
} from 'lucide-react';

const projectName = ({params}:{params :{project:string}}) => {
    const projectId =decodeURI(params.project);
  const [activeProject, setActiveProject] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const projects = [
    {
      id: 1,
      title: "Advanced Data Structures Suite",
      price: "$299",
      originalPrice: "$499",
      category: "Enterprise",
      rating: 4.9,
      reviews: 156,
      students: 2340,
      duration: "8 weeks",
      level: "Advanced",
      description: "Complete implementation of advanced data structures including B-trees, Red-Black trees, and Segment trees with real-world applications.",
      features: [
        "15+ Advanced Data Structures",
        "Production-Ready Code",
        "Comprehensive Testing Suite",
        "Performance Benchmarks",
        "Documentation & Examples",
        "24/7 Technical Support"
      ],
      tech: ["C++", "Python", "Java", "TypeScript"],
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop",
      trending: true
    },
    {
      id: 2,
      title: "Machine Learning Algorithms Pack",
      price: "$399",
      originalPrice: "$699",
      category: "AI/ML",
      rating: 4.8,
      reviews: 203,
      students: 1890,
      duration: "10 weeks",
      level: "Expert",
      description: "Cutting-edge ML algorithms implementation with optimization techniques and scalable architecture for enterprise applications.",
      features: [
        "20+ ML Algorithms",
        "GPU Optimization",
        "Distributed Computing",
        "Auto-scaling Architecture",
        "Model Deployment Pipeline",
        "Performance Monitoring"
      ],
      tech: ["Python", "TensorFlow", "PyTorch", "CUDA"],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
      trending: false
    },
    {
      id: 3,
      title: "Graph Algorithms Mastery",
      price: "$199",
      originalPrice: "$349",
      category: "Algorithms",
      rating: 4.9,
      reviews: 89,
      students: 1567,
      duration: "6 weeks",
      level: "Intermediate",
      description: "Master graph algorithms with optimized implementations for social networks, routing, and network analysis applications.",
      features: [
        "12+ Graph Algorithms",
        "Social Network Analysis",
        "Pathfinding Optimization",
        "Network Flow Solutions",
        "Visualization Tools",
        "Real-world Case Studies"
      ],
      tech: ["JavaScript", "Python", "Go", "Rust"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      trending: true
    },
    {
      id: 4,
      title: "Dynamic Programming Solutions",
      price: "$149",
      originalPrice: "$249",
      category: "Optimization",
      rating: 4.7,
      reviews: 134,
      students: 2100,
      duration: "5 weeks",
      level: "Intermediate",
      description: "Comprehensive collection of dynamic programming solutions with memoization and tabulation techniques for optimization problems.",
      features: [
        "25+ DP Problems",
        "Optimization Techniques",
        "Memory Management",
        "Time Complexity Analysis",
        "Interactive Visualizations",
        "Interview Preparation"
      ],
      tech: ["Java", "C++", "Python", "Scala"],
      image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&h=400&fit=crop",
      trending: false
    }
  ];

  const features = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: "Production-Ready Code",
      description: "Enterprise-grade implementations with proper error handling, logging, and documentation."
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Scalable Architecture",
      description: "Designed to handle millions of operations with optimal memory usage and performance."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Performance Optimized",
      description: "Benchmarked algorithms with complexity analysis and performance metrics included."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Thoroughly Tested",
      description: "100% code coverage with unit tests, integration tests, and stress testing suites."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Senior Software Engineer at Google",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face",
      quote: "These implementations saved our team months of development time. The code quality is exceptional."
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO at TechStartup",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
      quote: "Outstanding performance optimizations. We saw 40% improvement in our system throughput."
    },
    {
      name: "Emily Johnson",
      role: "Lead Developer at Microsoft",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
      quote: "The documentation and examples made integration seamless. Highly recommended for enterprise use."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30 mb-6">
                <TrendingUp className="w-4 h-4 text-blue-400 mr-2" />
                <span className="text-blue-300 text-sm font-medium">Trending in Enterprise Solutions</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent mb-6">
                Premium {projectId} Solutions
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">
                Enterprise-grade Data Structures & Algorithms implementations trusted by 
                <span className="text-blue-400 font-semibold"> Fortune 500 companies</span>. 
                Production-ready code that scales to millions of operations.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                  <span className="flex items-center">
                    Explore Projects
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
                
                <button className="group border-2 border-gray-600 hover:border-blue-500 text-gray-300 hover:text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:bg-blue-500/10">
                  <span className="flex items-center">
                    <Play className="w-5 h-5 mr-2" />
                    Watch Demo
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {[
              { icon: <Users className="w-6 h-6" />, number: "10,000+", label: "Developers" },
              { icon: <Code2 className="w-6 h-6" />, number: "500+", label: "Projects" },
              { icon: <Award className="w-6 h-6" />, number: "99.9%", label: "Uptime" },
              { icon: <Star className="w-6 h-6" />, number: "4.9/5", label: "Rating" }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                <div className="text-blue-400 mb-2 flex justify-center">{stat.icon}</div>
                <div className="text-2xl font-bold text-white mb-1">{stat.number}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Choose Our Solutions?
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Built for enterprise scale with performance, security, and maintainability in mind.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="text-blue-400 mb-4 group-hover:text-blue-300 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Production-ready implementations used by leading tech companies worldwide.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
            {projects.map((project, index) => (
              <div 
                key={project.id}
                className="group relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all duration-300 overflow-hidden hover:transform hover:scale-[1.02]"
              >
                {project.trending && (
                  <div className="absolute top-4 right-4 z-10">
                    <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                      Trending
                    </div>
                  </div>
                )}
                
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-blue-500/80 text-white text-xs px-2 py-1 rounded-full font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-gray-300 text-sm">{project.rating}</span>
                      <span className="text-gray-500 text-sm">({project.reviews})</span>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">{project.price}</div>
                      <div className="text-gray-500 text-sm line-through">{project.originalPrice}</div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="flex items-center space-x-4 text-xs text-gray-500 mb-4">
                    <div className="flex items-center">
                      <Users className="w-3 h-3 mr-1" />
                      {project.students}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {project.duration}
                    </div>
                    <div className="flex items-center">
                      <Award className="w-3 h-3 mr-1" />
                      {project.level}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.tech.slice(0, 3).map((tech, i) => (
                      <span key={i} className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-[1.02]">
                      Purchase Now
                    </button>
                    
                    <div className="flex space-x-2">
                      <button className="flex-1 border border-gray-600 hover:border-blue-500 text-gray-300 hover:text-white py-2 rounded-lg text-sm transition-all duration-300">
                        <Github className="w-4 h-4 inline mr-1" />
                        Preview
                      </button>
                      <button className="flex-1 border border-gray-600 hover:border-blue-500 text-gray-300 hover:text-white py-2 rounded-lg text-sm transition-all duration-300">
                        <Download className="w-4 h-4 inline mr-1" />
                        Demo
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              What Our Clients Say
            </h2>
            <p className="text-gray-400 text-lg">
              Trusted by developers at leading companies worldwide
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-blue-500/30 transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-gray-400 text-sm">{testimonial.role}</div>
                  </div>
                </div>
                
                <p className="text-gray-300 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex text-yellow-400 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-900/50 to-purple-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Scale Your Applications?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of developers who trust our solutions for their production systems.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
              Start Free Trial
            </button>
            <button className="border-2 border-gray-600 hover:border-blue-500 text-gray-300 hover:text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:bg-blue-500/10">
              Schedule Demo
            </button>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="flex items-center space-x-2">
              <Monitor className="w-5 h-5 text-gray-400" />
              <span className="text-gray-400 text-sm">Desktop Optimized</span>
            </div>
            <div className="flex items-center space-x-2">
              <Tablet className="w-5 h-5 text-gray-400" />
              <span className="text-gray-400 text-sm">Tablet Friendly</span>
            </div>
            <div className="flex items-center space-x-2">
              <Smartphone className="w-5 h-5 text-gray-400" />
              <span className="text-gray-400 text-sm">Mobile Ready</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default projectName;