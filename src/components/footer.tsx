// 

 "use client"

import Link from 'next/link'
import { 
  MapPinIcon, 
  PhoneIcon, 
  EnvelopeIcon,
  HeartIcon
} from '@heroicons/react/24/outline'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const informationLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Delivery Information', href: '/delivery' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms & Conditions', href: '/terms' },
    { name: 'Contact Us', href: '/contact' }
  ]

  const accountLinks = [
    { name: 'My Account', href: '/account' },
    { name: 'Order History', href: '/orders' },
    { name: 'Newsletter', href: '/newsletter' },
    { name: 'Brands', href: '/brands' },
    { name: 'Gift Voucher', href: '/gift-voucher' }
  ]

  const socialLinks = [
    {
      name: 'Facebook',
      href: 'https://facebook.com',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      ),
      hoverColor: 'hover:bg-blue-600 hover:shadow-blue-500/25'
    },
    {
      name: 'Twitter',
      href: 'https://twitter.com',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
        </svg>
      ),
      hoverColor: 'hover:bg-sky-500 hover:shadow-sky-500/25'
    },
    {
      name: 'YouTube',
      href: 'https://youtube.com',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ),
      hoverColor: 'hover:bg-red-600 hover:shadow-red-500/25'
    },
    {
      name: 'Instagram',
      href: 'https://instagram.com',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C3.809 14.899 3.29 13.728 3.29 12.396c0-1.297.519-2.448 1.366-3.323C5.531 8.198 6.702 7.679 8.034 7.679c1.297 0 2.448.519 3.323 1.394.875.875 1.366 2.026 1.366 3.323 0 1.332-.49 2.503-1.366 3.378-.875.905-2.026 1.414-3.323 1.414zm7.072-9.404h-2.906c-.519 0-.875-.356-.875-.875s.356-.875.875-.875h2.906c.519 0 .875.356.875.875s-.356.875-.875.875z"/>
        </svg>
      ),
      hoverColor: 'hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 hover:shadow-pink-500/25'
    }
  ]

  const contactInfo = [
    {
      icon: <MapPinIcon className="w-5 h-5" />,
      content: (
        <div>
          <div className="font-medium text-white">Jln Cempaka Wangi No 22</div>
          <div className="text-gray-300">Jakarta - Indonesia</div>
        </div>
      ),
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: <PhoneIcon className="w-5 h-5" />,
      content: (
        <div className="font-medium text-white">
          <Link href="tel:+622120022012" className="hover:text-blue-400 transition-colors">
            Call: +6221 2002 2012
          </Link>
        </div>
      ),
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <EnvelopeIcon className="w-5 h-5" />,
      content: (
        <div className="font-medium text-white">
          <Link href="mailto:hello@yourdomain.ltd" className="hover:text-green-400 transition-colors">
            Email: hello@yourdomain.ltd
          </Link>
        </div>
      ),
      gradient: 'from-green-500 to-teal-500'
    }
  ]

  const bottomLinks = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Support', href: '/support' }
  ]

  return (
<footer className="bg-neutral-700 text-neutral-100 relative overflow-hidden">      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true">
        <div className="absolute top-10 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-10 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse [animation-delay:2s]"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse [animation-delay:4s]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Information Section */}
          <div className="space-y-6 opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider relative">
                Information
                <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"></div>
              </h3>
              <nav className="space-y-3" role="navigation" aria-label="Information links">
                {informationLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="block text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 group relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900 rounded px-2 py-1"
                  >
                    <span className="relative z-10">{link.name}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 opacity-20 rounded"></div>
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* My Account Section */}
          <div className="space-y-6 opacity-0 animate-[fadeInUp_0.6s_ease-out_0.1s_forwards]">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider relative">
                My Account
                <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
              </h3>
              <nav className="space-y-3" role="navigation" aria-label="Account links">
                {accountLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="block text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 group relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 rounded px-2 py-1"
                  >
                    <span className="relative z-10">{link.name}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 opacity-20 rounded"></div>
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Follow Us Section */}
          <div className="space-y-6 opacity-0 animate-[fadeInUp_0.6s_ease-out_0.2s_forwards]">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider relative">
                Follow Us
                <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-green-500 to-teal-500 rounded-full"></div>
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Connect with us on social media for the latest updates, exclusive offers, and behind-the-scenes content.
              </p>
              
              {/* Social Media Icons */}
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 flex items-center justify-center text-white transition-all duration-300 hover:-translate-y-2 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-slate-900 ${social.hoverColor}`}
                    aria-label={`Follow us on ${social.name}`}
                  >
                    {social.icon}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Info Section */}
          <div className="space-y-6 opacity-0 animate-[fadeInUp_0.6s_ease-out_0.3s_forwards]">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider relative">
                Contact Info
                <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full"></div>
              </h3>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-3 border border-white/10 space-y-4">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3 group hover:bg-white/5 p-2 rounded-lg transition-colors duration-300">
                    <div className={`flex-shrink-0 w-8 h-8 bg-gradient-to-br ${item.gradient} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 text-white`}>
                      {item.icon}
                    </div>
                    <div className="text-gray-300 text-sm">
                      {item.content}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-10 pt-3 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                &copy; {currentYear}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-semibold">
                  Your Company
                </span>
                . All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1 flex items-center justify-center md:justify-start">
                Crafted with{' '}
                <HeartIcon className="w-4 h-4 text-red-400 mx-1 animate-pulse" />
                for amazing experiences
              </p>
            </div>
            
            <nav className="flex items-center space-x-6 text-sm text-gray-400" role="navigation" aria-label="Footer links">
              {bottomLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="hover:text-white transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded px-2 py-1"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </footer>
  )
}

export default Footer