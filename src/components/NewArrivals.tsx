"use client";
import React, { useState, useEffect, useMemo } from 'react';
import { Search, Filter, Calendar, Code, Cpu, Eye, ExternalLink, Grid, List, ArrowRight, X, ChevronDown, Star, Users, Clock } from 'lucide-react';
import { useSearch } from '@/lib/hooks/useProductSearch';
import { Topic } from '@/lib/meilisearch/indexes';
import { useRouter } from 'next/navigation';

const ProjectPortfolio = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedTechnology, setSelectedTechnology] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Topic | null>(null);
  
  // Use the search hook
  const {
    query,
    setQuery,
    results: projects,
    isSearching,
  } = useSearch();

  // Update search query when it changes
  useEffect(() => {
    setQuery(searchQuery);
  }, [searchQuery, setQuery]);

  // Extract unique values for filters from MeiliSearch results
  const categories = useMemo(() => {
    const uniqueCategories = new Set<string>(['All']);
    projects.forEach(project => {
      if (project.category) uniqueCategories.add(project.category);
    });
    return Array.from(uniqueCategories);
  }, [projects]);

  const years = useMemo(() => {
    const uniqueYears = new Set<string>(['All']);
    projects.forEach(project => {
      if (project.year) uniqueYears.add(project.year.toString());
    });
    return Array.from(uniqueYears).sort((a, b) => b.localeCompare(a));
  }, [projects]);

  const technologies = useMemo(() => {
    const uniqueTechs = new Set<string>(['All']);
    projects.forEach(project => {
      const techArray = Array.isArray(project.technology) 
        ? project.technology 
        : project.technology 
          ? [project.technology] 
          : [];
      techArray.forEach(tech => uniqueTechs.add(tech));
    });
    return Array.from(uniqueTechs);
  }, [projects]);

  // Filter projects based on selected filters
  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      
      const matchesYear = selectedYear === 'All' || 
        (project.year && project.year.toString() === selectedYear);
      
      const matchesTechnology = selectedTechnology === 'All' || 
        (Array.isArray(project.technology) 
          ? project.technology.includes(selectedTechnology)
          : project.technology === selectedTechnology);
      
      return matchesCategory && matchesYear && matchesTechnology;
    });
  }, [projects, selectedCategory, selectedYear, selectedTechnology]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedYear('All');
    setSelectedTechnology('All');
  };

  const ProjectCard = ({ project, isListView = false }: { project: Topic, isListView?: boolean }) => {
    const techArray = Array.isArray(project.technology) 
      ? project.technology 
      : project.technology 
        ? [project.technology] 
        : [];
    
    return (
      <article 
        className={`group relative bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-slate-300 transition-all duration-500 ease-out overflow-hidden ${isListView ? 'flex' : ''}`}
        role="article"
        aria-label={`Project: ${project.title}`}
      >
        {/* Hover Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B097F]/0 via-transparent to-[#FFAA00]/0 group-hover:from-[#0B097F]/5 group-hover:to-[#FFAA00]/5 transition-all duration-500 pointer-events-none rounded-2xl"></div>
        
        {/* Project Image/Icon */}
        <div className={`relative ${isListView ? 'w-64 h-40 flex-shrink-0' : 'h-56'} bg-gradient-to-br from-[#0B097F] via-[#1a1493] to-[#2d28a7] flex items-center justify-center overflow-hidden`}>
          <div className="absolute inset-0 bg-gradient-to-br from-[#FFAA00]/10 to-transparent"></div>
          <div className="relative text-5xl text-white/90 group-hover:scale-110 transition-transform duration-300">
            {project.image || '🚀'}
          </div>
          
          {/* Status Badge */}
          {project.status && (
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                {project.status}
              </span>
            </div>
          )}
          
          {/* Year Badge */}
          {project.year && (
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-sm text-white border border-white/30">
                {project.year}
              </span>
            </div>
          )}
        </div>
        
        {/* Content */}
        <div className={`p-6 flex-1 ${isListView ? '' : 'relative'}`}>
          {/* Header */}
          <div className="mb-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className={`font-bold text-slate-900 leading-tight group-hover:text-[#0B097F] transition-colors duration-300 ${isListView ? 'text-lg' : 'text-xl'}`}>
                {project.title}
              </h3>
              {project.category && (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-[#FFAA00]/10 text-[#0B097F] border border-[#FFAA00]/20 ml-2 flex-shrink-0">
                  {project.category}
                </span>
              )}
            </div>
            
            {/* Meta Information */}
            <div className="flex items-center gap-4 text-xs text-slate-500">
              {project.duration && (
                <div className="flex items-center gap-1">
                  <Clock size={12} />
                  <span>{project.duration}</span>
                </div>
              )}
              {project.client && (
                <div className="flex items-center gap-1">
                  <Users size={12} />
                  <span>{project.client}</span>
                </div>
              )}
            </div>
          </div>
          
          {/* Description */}
          <p className={`text-slate-600 leading-relaxed mb-4 ${isListView ? 'text-sm line-clamp-2' : 'line-clamp-3'}`}>
            {project.description}
          </p>
          
          {/* Technologies */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-1.5">
              {techArray.slice(0, isListView ? 3 : 4).map((tech, index) => (
                <span 
                  key={index} 
                  className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700 hover:bg-[#0B097F]/10 hover:text-[#0B097F] transition-colors duration-200"
                >
                  {tech}
                </span>
              ))}
              {techArray.length > (isListView ? 3 : 4) && (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs text-slate-500 bg-slate-50">
                  +{techArray.length - (isListView ? 3 : 4)} more
                </span>
              )}
            </div>
          </div>
          
          {/* Action Button */}
          <div className={`${isListView ? 'mt-auto' : ''}`}>
            <button 
              onClick={() => setSelectedProject(project)}
              className="group/btn inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#0B097F] to-[#1a1493] text-white text-sm font-medium rounded-lg hover:from-[#FFAA00] hover:to-[#ffb82e] focus:outline-none focus:ring-2 focus:ring-[#0B097F]/20 focus:ring-offset-2 transition-all duration-300 shadow-sm hover:shadow-md"
              aria-label={`View details for ${project.title}`}
            >
              <Eye size={16} className="group-hover/btn:scale-110 transition-transform duration-200" />
              View Details
              <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* SEO Meta Tags Helper Comment */}
      {/* Add these meta tags to your page head:
          <title>Project Portfolio - Engineering Solutions & Innovation</title>
          <meta name="description" content="Explore our comprehensive collection of engineering projects across multiple domains. Showcasing innovative solutions in technology, software development, and engineering excellence." />
          <meta name="keywords" content="engineering projects, software development, technology solutions, project portfolio, innovation" />
          <meta property="og:title" content="Project Portfolio - Engineering Solutions" />
          <meta property="og:description" content="Discover cutting-edge engineering projects and innovative solutions across various technology domains." />
      */}
      
      {/* Header Section */}
      <header className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B097F] via-[#1a1493] to-[#2d28a7]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#FFAA00]/10 via-transparent to-transparent"></div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(255, 170, 0, 0.2) 0%, transparent 25%), radial-gradient(circle at 75% 75%, rgba(255, 255, 255, 0.1) 0%, transparent 25%)',
            backgroundSize: '100px 100px'
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 text-white leading-tight">
              Project <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFAA00] to-[#ffb82e]">Portfolio</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed mb-8">
              Discover our comprehensive collection of engineering excellence and innovative solutions across multiple technology domains
            </p>
            
            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FFAA00]">{projects.length}+</div>
                <div className="text-sm text-white/70">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FFAA00]">{categories.length - 1}+</div>
                <div className="text-sm text-white/70">Categories</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FFAA00]">{technologies.length - 1}+</div>
                <div className="text-sm text-white/70">Technologies</div>
              </div>
            </div>
            
            <div className="w-32 h-1 mx-auto rounded-full bg-gradient-to-r from-[#FFAA00] via-white/50 to-[#FFAA00]"></div>
          </div>
        </div>
      </header>

      {/* Search and Filters */}
      <section className="sticky top-0 z-40 bg-white/95 backdrop-blur-lg border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Enhanced Search Bar */}
            <div className="flex-1 relative group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 group-focus-within:text-[#0B097F] w-5 h-5 transition-colors duration-200" />
              <input
                type="search"
                placeholder="Search projects by title, description, or technology..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B097F]/20 focus:border-[#0B097F] text-slate-800 placeholder-slate-400 transition-all duration-200 hover:bg-white"
                aria-label="Search projects"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-[#0B097F] to-[#1a1493] text-white rounded-xl hover:from-[#FFAA00] hover:to-[#ffb82e] focus:outline-none focus:ring-2 focus:ring-[#0B097F]/20 transition-all duration-300 shadow-sm hover:shadow-md font-medium"
              aria-expanded={showFilters}
              aria-label="Toggle filters"
            >
              <Filter size={18} />
              Filters
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            {/* View Mode Toggle */}
            <div className="flex bg-slate-100 rounded-xl p-1 shadow-inner">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 rounded-lg transition-all duration-200 ${
                  viewMode === 'grid' 
                    ? 'bg-white text-[#0B097F] shadow-sm' 
                    : 'text-slate-600 hover:text-slate-800'
                }`}
                aria-label="Grid view"
              >
                <Grid size={18} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 rounded-lg transition-all duration-200 ${
                  viewMode === 'list' 
                    ? 'bg-white text-[#0B097F] shadow-sm' 
                    : 'text-slate-600 hover:text-slate-800'
                }`}
                aria-label="List view"
              >
                <List size={18} />
              </button>
            </div>
          </div>

          {/* Enhanced Filters Panel */}
          {showFilters && (
            <div className="mt-6 p-6 bg-gradient-to-br from-[#0B097F] via-[#1a1493] to-[#2d28a7] rounded-2xl shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Category Filter */}
                <div>
                  <label htmlFor="category-filter" className="block text-sm font-semibold text-white mb-3">
                    Category
                  </label>
                  <select
                    id="category-filter"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full p-3 bg-white/95 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFAA00] focus:border-transparent text-slate-800 font-medium"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                {/* Year Filter */}
                <div>
                  <label htmlFor="year-filter" className="block text-sm font-semibold text-white mb-3">
                    Year
                  </label>
                  <select
                    id="year-filter"
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="w-full p-3 bg-white/95 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFAA00] focus:border-transparent text-slate-800 font-medium"
                  >
                    {years.map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>

                {/* Technology Filter */}
                <div>
                  <label htmlFor="tech-filter" className="block text-sm font-semibold text-white mb-3">
                    Technology
                  </label>
                  <select
                    id="tech-filter"
                    value={selectedTechnology}
                    onChange={(e) => setSelectedTechnology(e.target.value)}
                    className="w-full p-3 bg-white/95 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFAA00] focus:border-transparent text-slate-800 font-medium"
                  >
                    {technologies.map(tech => (
                      <option key={tech} value={tech}>{tech}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                <button
                  onClick={clearFilters}
                  className="text-[#FFAA00] hover:text-white transition-colors text-sm font-semibold underline decoration-2 underline-offset-2 hover:no-underline"
                >
                  Clear All Filters
                </button>
                <div className="flex items-center gap-2 text-sm text-white/80">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm font-semibold">
                    {filteredProjects.length}
                  </span>
                  <span>projects found</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Projects Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isSearching ? (
          <div className="text-center py-20">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-200 border-t-[#0B097F] mx-auto"></div>
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-r-[#FFAA00] animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
            </div>
            <h2 className="mt-6 text-xl font-semibold text-slate-700">Searching projects...</h2>
            <p className="text-slate-500">Finding the best matches for you</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-8xl mb-6 opacity-50">🔍</div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4">No projects found</h2>
            <p className="text-lg text-slate-600 mb-8 max-w-md mx-auto">
              Try adjusting your search criteria or filters to discover more projects
            </p>
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#0B097F] to-[#1a1493] text-white rounded-xl hover:from-[#FFAA00] hover:to-[#ffb82e] transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
            >
              <X size={18} />
              Clear All Filters
            </button>
          </div>
        ) : (
          <>
            {/* Results Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  {searchQuery ? `Search Results` : 'All Projects'}
                </h2>
                <p className="text-slate-600 mt-1">
                  {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} found
                </p>
              </div>
            </div>

            {/* Projects Grid/List */}
            <div className={
              viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8' 
                : 'space-y-6'
            }>
              {filteredProjects.map(project => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  isListView={viewMode === 'list'} 
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Enhanced Project Detail Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-[#0B097F] to-[#1a1493] text-white p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">{selectedProject.title}</h2>
                {selectedProject.category && (
                  <p className="text-white/80 mt-1">{selectedProject.category}</p>
                )}
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 hover:bg-white/20 rounded-xl transition-colors duration-200"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-8 overflow-y-auto max-h-[calc(90vh-100px)]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div>
                  {/* Project Visual */}
                  <div className="h-72 bg-gradient-to-br from-[#0B097F] via-[#1a1493] to-[#2d28a7] rounded-2xl flex items-center justify-center text-9xl text-white/90 mb-8 shadow-lg">
                    {selectedProject.image || '🚀'}
                  </div>
                  
                  {/* Project Meta */}
                  <div className="bg-slate-50 rounded-2xl p-6 space-y-4">
                    <h4 className="font-bold text-slate-800 text-lg mb-4">Project Information</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {selectedProject.year && (
                        <div className="flex items-center gap-3">
                          <Calendar size={16} className="text-[#0B097F]" />
                          <div>
                            <span className="text-xs text-slate-500 block">Year</span>
                            <span className="font-semibold text-slate-800">{selectedProject.year}</span>
                          </div>
                        </div>
                      )}
                      {selectedProject.duration && (
                        <div className="flex items-center gap-3">
                          <Clock size={16} className="text-[#0B097F]" />
                          <div>
                            <span className="text-xs text-slate-500 block">Duration</span>
                            <span className="font-semibold text-slate-800">{selectedProject.duration}</span>
                          </div>
                        </div>
                      )}
                      {selectedProject.client && (
                        <div className="flex items-center gap-3">
                          <Users size={16} className="text-[#0B097F]" />
                          <div>
                            <span className="text-xs text-slate-500 block">Client</span>
                            <span className="font-semibold text-slate-800">{selectedProject.client}</span>
                          </div>
                        </div>
                      )}
                      {selectedProject.status && (
                        <div className="flex items-center gap-3">
                          <Star size={16} className="text-green-600" />
                          <div>
                            <span className="text-xs text-slate-500 block">Status</span>
                            <span className="font-semibold text-green-600">{selectedProject.status}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  {/* Description */}
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg mb-4">About This Project</h4>
                    <p className="text-slate-700 leading-relaxed text-base">{selectedProject.description}</p>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg mb-4">Technologies & Tools</h4>
                    <div className="flex flex-wrap gap-2">
                      {(Array.isArray(selectedProject.technology) 
                        ? selectedProject.technology 
                        : selectedProject.technology 
                          ? [selectedProject.technology] 
                          : []).map((tech, index) => (
                        <span 
                          key={index} 
                          className="inline-flex items-center px-3 py-2 bg-gradient-to-r from-[#0B097F]/10 to-[#FFAA00]/10 text-[#0B097F] border border-[#0B097F]/20 rounded-lg text-sm font-medium hover:from-[#0B097F]/20 hover:to-[#FFAA00]/20 transition-colors duration-200"
                        >
                          <Code size={14} className="mr-2" />
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Features */}
                  {selectedProject.features && (
                    <div>
                      <h4 className="font-bold text-slate-800 text-lg mb-4">Key Features & Highlights</h4>
                      <ul className="space-y-3">
                        {(Array.isArray(selectedProject.features) 
                          ? selectedProject.features 
                          : []).map((feature, index) => (
                          <li key={index} className="flex items-start gap-3 text-slate-700">
                            <div className="w-2 h-2 bg-gradient-to-r from-[#0B097F] to-[#382807] rounded-full mt-2 flex-shrink-0"></div>
                            <span className="leading-relaxed">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* CTA Button */}
                  <div className="pt-6 border-t border-slate-200">
                    <button 
                      onClick={() => router.push(`/topics/${selectedProject.id}`)}
                      className="w-full bg-gradient-to-r from-[#0B097F] via-[#1a1493] to-[#2d28a7] hover:from-[#FFAA00] hover:via-[#ffb82e] hover:to-[#ffaa00] text-white py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl group"
                    >
                      <ExternalLink size={20} className="group-hover:scale-110 transition-transform duration-200" />
                      Explore Full Project Details
                      <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-200" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectPortfolio;