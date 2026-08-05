import React from 'react';

export function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen flex bg-white">
      {/* Left side - Image & Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-neutral-900 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=2069&auto=format&fit=crop")' }}
        ></div>
        
        {/* Orange Overlay */}
        <div className="absolute inset-0 z-10 bg-[#FF9F1C] bg-opacity-85 mix-blend-multiply"></div>
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#FF9F1C] to-transparent opacity-90"></div>

        {/* Content */}
        <div className="relative z-20 flex flex-col justify-between p-12 text-white h-full w-full">
          <div>
            <div className="flex items-center gap-2 mb-16">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-[#FF9F1C] font-bold text-xl">Z</span>
              </div>
              <span className="text-2xl font-bold tracking-tight">Zymio</span>
            </div>
          </div>
          
          <div className="max-w-md">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Connect. Share. <br />
              <span className="text-white/90">Experience.</span>
            </h1>
            <p className="text-lg text-white/80 font-medium">
              Join the most vibrant community of creators and friends. Share your world in a new way.
            </p>
          </div>
          
          <div className="mt-8 flex items-center gap-4 text-sm font-medium text-white/70">
            <span>© 2026 Zymio Inc.</span>
            <div className="w-1 h-1 rounded-full bg-white/50"></div>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <div className="w-1 h-1 rounded-full bg-white/50"></div>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>

      {/* Right side - Auth Form */}
      <div className="w-full lg:w-1/2 flex flex-col relative overflow-y-auto">
        {/* Mobile Logo */}
        <div className="lg:hidden sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#FF9F1C] rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">Z</span>
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">Zymio</span>
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 md:px-20 xl:px-28 py-10 sm:py-12">
          <div className="max-w-md w-full mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
              <p className="text-gray-500">{subtitle}</p>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
