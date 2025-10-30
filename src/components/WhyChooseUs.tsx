// export default function WhyChooseUs() {
//   const features = [
//     {
//       title: "Free Shipping",
//       description: "On all orders over $50",
//       icon: "🚚",
//     },
//     {
//       title: "Easy Returns",
//       description: "30-day return policy",
//       icon: "🔄",
//     },
//     {
//       title: "Secure Payment",
//       description: "100% secure checkout",
//       icon: "🔒",
//     },
//     {
//       title: "24/7 Support",
//       description: "Dedicated support",
//       icon: "📞",
//     },
//   ];

//   return (
//     <section className="mb-16">
//       <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Why Choose Us</h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         {features.map((feature, index) => (
//           <div key={index} className="bg-white p-6 rounded-lg shadow-sm text-center">
//             <div className="text-4xl mb-4">{feature.icon}</div>
//             <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
//             <p className="text-gray-600">{feature.description}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

"use client"

import { motion } from "framer-motion"
import { Code, Smartphone, FileText, Monitor, Laptop, Settings } from "lucide-react"

// Main component
export default function WhyChooseUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.6,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const phoneVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.3,
      },
    },
  }

  return (
    <div className="min-h-screen py-16 px-4 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-center mb-16"
          style={{
            color: 'black',
          }}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          WHY CHOOSE US
        </motion.h1>

        {/* Main Content Grid */}
        <motion.div
          className="relative grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Column */}
          <div className="space-y-8 lg:space-y-12">
            {/* Source Code */}
            <motion.div className="text-center lg:text-right" variants={itemVariants}>
              <div className="flex items-center justify-center lg:justify-end gap-4 mb-4">
                <div className="order-2 lg:order-1">
                  <h3 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: '#12284b' }}>
                    Source code
                  </h3>
                  <p className="text-sm md:text-base max-w-xs" style={{ color: '#1a3a6a' }}>
                    We will provide the complete source code.
                  </p>
                </div>
                <div 
                  className="order-1 lg:order-2 p-3 rounded-lg"
                  style={{ background: 'linear-gradient(135deg, #12284b, #1a3a6a)' }}
                >
                  <Code className="w-8 h-8 text-white" />
                </div>
              </div>
            </motion.div>

            {/* Mobile App */}
            <motion.div className="text-center lg:text-right" variants={itemVariants}>
              <div className="flex items-center justify-center lg:justify-end gap-4 mb-4">
                <div className="order-2 lg:order-1">
                  <h3 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: '#12284b' }}>
                    Mobile App
                  </h3>
                  <p className="text-sm md:text-base max-w-xs" style={{ color: '#1a3a6a' }}>
                    You will get mobile app installable in your mobile for your demo.
                  </p>
                </div>
                <div 
                  className="order-1 lg:order-2 p-3 rounded-lg"
                  style={{ background: 'linear-gradient(135deg, #12284b, #1a3a6a)' }}
                >
                  <Smartphone className="w-8 h-8 text-white" />
                </div>
              </div>
            </motion.div>

            {/* Documentation */}
            <motion.div className="text-center lg:text-right" variants={itemVariants}>
              <div className="flex items-center justify-center lg:justify-end gap-4 mb-4">
                <div className="order-2 lg:order-1">
                  <h3 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: '#12284b' }}>
                    Documentation
                  </h3>
                  <p className="text-sm md:text-base max-w-xs" style={{ color: '#1a3a6a' }}>
                    Which inculdes 12 chapters like Abstract, Modules & UML diagrams with 40 - 50 pages.
                  </p>
                </div>
                <div 
                  className="order-1 lg:order-2 p-3 rounded-lg"
                  style={{ background: 'linear-gradient(135deg, #12284b, #1a3a6a)' }}
                >
                  <FileText className="w-8 h-8 text-white" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Center - Phone Mockup */}
          <motion.div className="flex justify-center order-first lg:order-none" variants={phoneVariants}>
            <div className="relative w-64 md:w-80 lg:w-96">
              <div 
                className="rounded-[3rem] p-2 shadow-2xl"
                style={{ background: 'linear-gradient(135deg, #12284b, #1a3a6a)' }}
              >
                <div className="bg-white rounded-[2.5rem] overflow-hidden">
                  {/* Phone Screen Content */}
                  <div 
                    className="p-6 h-[500px] md:h-[600px] lg:h-[700px]"
                    style={{ background: `linear-gradient(180deg, #12284b, #1a3a6a, #2d4f8b)` }}
                  >
                    {/* Menu Bar */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex flex-col gap-1">
                        <div className="w-6 h-0.5" style={{ backgroundColor: '#ffc52f' }}></div>
                        <div className="w-4 h-0.5" style={{ backgroundColor: '#ffc52f' }}></div>
                        <div className="w-6 h-0.5" style={{ backgroundColor: '#ffc52f' }}></div>
                      </div>
                      <div className="text-xs" style={{ color: '#ffc52f' }}>
                        Discover Testing Solutions
                      </div>
                      <div 
                        className="w-6 h-6 rounded-full"
                        style={{ background: 'linear-gradient(135deg, #12284b, #1a3a6a)' }}
                      ></div>
                    </div>

                    {/* No hidden charges */}
                    <div className="text-center mb-8">
                      <h4 className="text-lg font-bold mb-2" style={{ color: '#ffc52f' }}>
                        No hidden charges,
                      </h4>
                      <p className="text-sm" style={{ color: '#a8c0ff' }}>
                        Choose your{" "}
                        <span className="font-semibold" style={{ color: '#ffc52f' }}>
                          project plan
                        </span>
                      </p>
                    </div>

                    {/* Our Projects */}
                    <div className="mb-6">
                      <h4 className="text-lg font-bold mb-4" style={{ color: '#ffc52f' }}>
                        Our Projects
                      </h4>

                      <div className="space-y-4">
                        <div>
                          <h5 className="font-semibold mb-2" style={{ color: '#ffc52f' }}>
                            Research Projects
                          </h5>
                          <p className="text-xs leading-relaxed" style={{ color: '#a8c0ff' }}>
                            Research projects are academic or scientific endeavors aimed at the advancement of knowledge
                            in your field through hands-on research projects supervised by faculty members.
                          </p>
                        </div>

                        <div>
                          <h5 className="font-semibold mb-2" style={{ color: '#ffc52f' }}>
                            Innovation Projects
                          </h5>
                          <p className="text-xs leading-relaxed" style={{ color: '#a8c0ff' }}>
                            Turn your innovative ideas into reality with our innovation projects, which provide students
                            with the opportunity to develop creative solutions, prototypes, business plans, and
                            go-to-market strategies.
                          </p>
                        </div>

                        <div>
                          <h5 className="font-semibold mb-2" style={{ color: '#ffc52f' }}>
                            Social Impact Projects
                          </h5>
                          <p className="text-xs leading-relaxed" style={{ color: '#a8c0ff' }}>
                            Make a difference in your community and address real-world challenges with our social impact
                            projects, which focus on sustainability, social justice, healthcare, education, and more.
                          </p>
                        </div>

                        <div>
                          <h5 className="font-semibold" style={{ color: '#ffc52f' }}>
                            Wide range of domains
                          </h5>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Navigation */}
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="flex justify-center gap-8">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center"
                          style={{ background: 'linear-gradient(135deg, #12284b, #1a3a6a)' }}
                        >
                          <div className="w-4 h-4" style={{ backgroundColor: '#ffc52f' }}></div>
                        </div>
                        <div className="w-8 h-8 rounded-full" style={{ backgroundColor: '#a8c0ff' }}></div>
                        <div className="w-8 h-8 rounded-full" style={{ backgroundColor: '#a8c0ff' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <div className="space-y-8 lg:space-y-12">
            {/* Installation & Configuration */}
            <motion.div className="text-center lg:text-left" variants={itemVariants}>
              <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
                <div 
                  className="p-3 rounded-lg"
                  style={{ background: 'linear-gradient(135deg, #12284b, #1a3a6a)' }}
                >
                  <Monitor className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: '#12284b' }}>
                    Installation & Configuration
                  </h3>
                  <p className="text-sm md:text-base max-w-xs" style={{ color: '#1a3a6a' }}>
                    We will do installation & configuration the project in your laptop/pc.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Explanation & Demo */}
            <motion.div className="text-center lg:text-left" variants={itemVariants}>
              <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
                <div 
                  className="p-3 rounded-lg"
                  style={{ background: 'linear-gradient(135deg, #12284b, #1a3a6a)' }}
                >
                  <Laptop className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: '#12284b' }}>
                    Explanation & Demo
                  </h3>
                  <p className="text-sm md:text-base max-w-xs" style={{ color: '#1a3a6a' }}>
                    We access your computer through anydesk and we ill show the demo.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Support & Guideline */}
            <motion.div className="text-center lg:text-left" variants={itemVariants}>
              <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
                <div 
                  className="p-3 rounded-lg"
                  style={{ background: 'linear-gradient(135deg, #12284b, #1a3a6a)' }}
                >
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: '#12284b' }}>
                    Support & Guideline
                  </h3>
                  <p className="text-sm md:text-base max-w-xs" style={{ color: '#1a3a6a' }}>
                    We support by Email, Call andn Chat guidelines of projects execution.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* More About Us Button */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <motion.button
            className="px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 text-white"
            style={{ background: 'linear-gradient(135deg, #12284b, #1a3a6a, #ffc52f)' }}
            whileHover={{
              scale: 1.05,
              boxShadow: `0 0 15px rgba(18, 40, 75, 0.6)`
            }}
            whileTap={{ scale: 0.95 }}
          >
            MORE ABOUT US
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}