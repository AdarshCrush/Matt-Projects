'use client'

import { ChevronRight, Star, Play, ShoppingCart, ArrowRight, CheckCircle, Users, Award, Clock, Rocket, Zap, Sparkles, Heart, Share2 } from 'lucide-react';
import { useEffect, useState, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function ElectronicsProjectsLanding({ params }: { params: { project: string } }) {
  const [currentProject, setCurrentProject] = useState(0);
  const [projectName, setProjectName] = useState("");
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const router = useRouter();

  // Memoized static data
  const stats = useMemo(() => [
    { number: "10K+", label: "Students Enrolled", icon: <Users className="w-4 h-4" /> },
    { number: "500+", label: "Projects Completed", icon: <CheckCircle className="w-4 h-4" /> },
    { number: "98%", label: "Success Rate", icon: <Award className="w-4 h-4" /> },
    { number: "24/7", label: "Support Available", icon: <Clock className="w-4 h-4" /> }
  ], []);

  // Toggle favorite
  const toggleFavorite = (productId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  // Optimized data fetching
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const { project } = params;
      const decodedProjectName = decodeURIComponent(project);
      setProjectName(decodedProjectName);

      const collectionsRes = await fetch("/api/collections");
      if (!collectionsRes.ok) throw new Error('Failed to fetch collections');
      
      const collectionsData = await collectionsRes.json();
      const collection = collectionsData.collections.find((col: any) => 
        col.title === decodedProjectName
      );

      if (collection) {
        const productsRes = await fetch(`/api/collections/${collection.id}`);
        if (!productsRes.ok) throw new Error('Failed to fetch products');
        
        const productsData = await productsRes.json();
        console.log(productsData.products );
        
        setProducts(productsData.products || []);
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load projects');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (products.length > 0) {
      const interval = setInterval(() => {
        setCurrentProject((prev) => (prev + 1) % Math.min(products.length, 4));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [products.length]);

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut" }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  // Compact Carousel Component
  const CompactCarousel = ({ products }: { products: any[] }) => {
    const visibleProducts = products.slice(0, 4);
    
    if (visibleProducts.length === 0) {
      return (
        <div className="h-64 flex items-center justify-center bg-gray-50 rounded-2xl">
          <div className="text-gray-500">No projects found</div>
        </div>
      );
    }

    return (
      <motion.div 
        className="relative h-64"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div className="relative h-full flex items-center justify-center">
          {visibleProducts.map((project, index) => {
            const isActive = index === currentProject;
            
            return (
              <motion.div
                key={project.id || index}
                className={`absolute w-64 h-56 transition-all duration-500 ease-out ${
                  isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
                initial={false}
                animate={{ 
                  scale: isActive ? 1 : 0.95,
                  opacity: isActive ? 1 : 0
                }}
              >
                <div className="flex flex-col h-full bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
                  {/* Image Section */}
                  <div className="relative h-32 overflow-hidden rounded-t-xl">
                    <img
                      src={project.image || '/placeholder-image.jpg'}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    
                    {/* Badges */}
                    <div className="absolute top-2 right-2 px-2 py-1 bg-blue-500 text-white rounded-full text-xs font-semibold">
                      {project.price || '$0.00'}
                    </div>
                    <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      {project.rating || '5.0'}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1 line-clamp-1 text-sm">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 text-xs mb-3 line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <button 
                      className="w-full py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-medium text-xs hover:shadow-md transition-all duration-300 flex items-center justify-center gap-2"
                      onClick={() => router.push(`/products/${project.handle}`)}
                    >
                      <ShoppingCart className="w-3 h-3" />
                      Get Project
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Navigation Dots */}
        {visibleProducts.length > 1 && (
          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
            {visibleProducts.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentProject(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentProject 
                    ? 'bg-blue-500 w-4' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        )}
      </motion.div>
    );
  };

  // Project Card Component
  const ProjectCard = ({ project, index }: { project: any; index: number }) => {
    const isFavorite = favorites.has(project.id);
    
    return (
      <motion.div
        key={project.id}
        className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group overflow-hidden"
         whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true }}
        whileHover={{ y: -5 }}
      >
        {/* Image Section */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={project.images?.[0]?.src || project.image || '/placeholder-image.jpg'}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Action Buttons */}
          <div className="absolute top-3 right-3 flex gap-2">
            <button
              onClick={() => toggleFavorite(project.id)}
              className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
                isFavorite 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white/90 text-gray-600 hover:bg-red-500 hover:text-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full text-gray-600 hover:bg-blue-500 hover:text-white transition-all duration-300">
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          {/* Difficulty Badge */}
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 bg-green-500 text-white rounded-full text-xs font-medium">
              Beginner
            </span>
          </div>

          {/* Quick View Button */}
          <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button className="px-4 py-2 bg-white text-gray-800 rounded-lg font-medium text-sm hover:bg-gray-50 transition-colors duration-300">
              Quick View
            </button>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-4">
          {/* Title and Description */}
          <div className="mb-3">
            <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">{project.title}</h3>
            <p className="text-gray-600 text-sm line-clamp-2 mb-3">
              {project.body_html?.replace(/<[^>]+>/g, "") || project.description}
            </p>
          </div>

          {/* Features */}
          <div className="space-y-2 mb-4">
            {project.tags && (
              <div className="flex items-center text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                <span className="line-clamp-1">{project.tags}</span>
              </div>
            )}
            <div className="flex items-center text-sm text-gray-600">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
              Complete Documentation
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
              Step-by-step Guide
            </div>
          </div>

          {/* Rating and Price */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-3 h-3 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-xs text-gray-500 ml-1">4.8</span>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-gray-900">{project.variants[0].price}</div>
              <div className="text-xs text-gray-500 line-through">$79.99</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-2">
            <button 
              className="flex-1 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-medium text-sm hover:shadow-md transition-all duration-300 flex items-center justify-center gap-2"
              onClick={() => router.push(`/products/${project.handle}`)}
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium text-sm hover:bg-gray-50 transition-all duration-300">
              <Play className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  // Loading Skeleton for Project Cards
  const ProjectCardSkeleton = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 animate-pulse">
      <div className="h-48 bg-gray-200 rounded-t-xl"></div>
      <div className="p-4">
        <div className="h-4 bg-gray-200 rounded mb-2"></div>
        <div className="h-3 bg-gray-200 rounded mb-3"></div>
        <div className="space-y-2 mb-4">
          <div className="h-3 bg-gray-200 rounded"></div>
          <div className="h-3 bg-gray-200 rounded"></div>
        </div>
        <div className="flex justify-between mb-4">
          <div className="h-4 bg-gray-200 rounded w-16"></div>
          <div className="h-6 bg-gray-200 rounded w-12"></div>
        </div>
        <div className="h-10 bg-gray-200 rounded"></div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content - Compact & Clean */}
            <motion.div
              initial="initial"
              animate="animate"
              variants={staggerChildren}
              className="text-center lg:text-left"
            >
              <motion.div variants={fadeInUp}>
                {/* Badge */}
                <motion.div 
                  className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium mb-4 border border-blue-200"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <Sparkles className="w-3 h-3 mr-1" />
                  Popular Projects
                </motion.div>

                {/* Main Heading */}
                <motion.h1 
                  className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  Master{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    {projectName}
                  </span>{' '}
                  with Hands-on Projects
                </motion.h1>

                {/* Description */}
                <motion.p 
                  className="text-lg text-gray-600 mb-6 leading-relaxed max-w-md mx-auto lg:mx-0"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  Build practical skills with complete project kits, step-by-step guides, 
                  and expert support. Perfect for beginners and advanced learners.
                </motion.p>

                {/* Stats */}
                <motion.div 
                  className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 max-w-sm mx-auto lg:mx-0"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center lg:text-left">
                      <div className="flex items-center justify-center lg:justify-start gap-1 mb-1">
                        <div className="text-blue-500">{stat.icon}</div>
                        <div className="text-xl font-bold text-gray-900">{stat.number}</div>
                      </div>
                      <div className="text-xs text-gray-500">{stat.label}</div>
                    </div>
                  ))}
                </motion.div>

                {/* CTA Buttons */}
                <motion.div 
                  className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2">
                    <Rocket className="w-4 h-4" />
                    Start Learning
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-300 flex items-center justify-center gap-2">
                    <Play className="w-4 h-4" />
                    Watch Demo
                  </button>
                </motion.div>

                {/* Trust Indicators */}
                <motion.div 
                  className="mt-6 flex flex-col sm:flex-row items-center gap-4 text-sm text-gray-500"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <span>4.9/5 from 2k+ reviews</span>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right Content - Compact Carousel */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Background Decoration */}
              <div className="absolute -inset-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl -z-10"></div>
              
              {/* Floating Elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-8 h-8 bg-blue-200 rounded-full"
                animate={{
                  y: [0, -10, 0],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-6 h-6 bg-cyan-200 rounded-full"
                animate={{
                  y: [0, 10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              />

              {/* Carousel Container */}
              <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 shadow-sm">
                {loading ? (
                  <div className="h-64 flex items-center justify-center">
                    <div className="text-blue-500 text-sm flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                      Loading projects...
                    </div>
                  </div>
                ) : (
                  <CompactCarousel products={products} />
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.div
            className="text-gray-400 text-xs mb-2"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Scroll to explore
          </motion.div>
          <motion.div
            className="w-5 h-8 border border-gray-300 rounded-full mx-auto flex justify-center"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-2 bg-gray-400 rounded-full mt-2"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Learning Path Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Learning Path</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Progress from beginner to expert with our structured curriculum
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Beginner Level",
                description: "Start with fundamentals and basic projects",
                color: "from-blue-500 to-cyan-500",
                steps: ["Basic Electronics", "Simple Circuits", "Intro to Coding"]
              },
              {
                title: "Intermediate Level",
                description: "Build complex systems and applications",
                color: "from-cyan-500 to-green-500",
                steps: ["Circuit Design", "Microcontrollers", "Sensor Integration"]
              },
              {
                title: "Advanced Projects",
                description: "Industry-level applications and solutions",
                color: "from-green-500 to-emerald-500",
                steps: ["IoT Systems", "Wireless Communication", "AI Integration"]
              }
            ].map((path, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${path.color} rounded-xl flex items-center justify-center mb-4 text-white`}>
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{path.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{path.description}</p>
                <ul className="space-y-2">
                  {path.steps.map((step, stepIndex) => (
                    <li key={stepIndex} className="flex items-center text-gray-700 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      {step}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Cards Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Projects</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our handpicked collection of {projectName} projects
            </p>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <ProjectCardSkeleton key={item} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <div className="text-red-500 text-lg mb-4">{error}</div>
              <button 
                onClick={fetchData}
                className="px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors duration-300"
              >
                Try Again
              </button>
            </div>
          ) : (
            <>
              {/* Project Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {products.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </div>

              {/* Load More Button */}
              {products.length > 0 && (
                <div className="text-center">
                  <button className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all duration-300">
                    Load More Projects
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}