import React from 'react';

export const LayoutLoader = () => {
  return (
    <div className="flex h-[calc(100vh-4rem)]">

      {/* Left Sidebar - hidden on xs, visible on sm and up */}
      <div className="hidden sm:block sm:w-1/3 md:w-1/4 h-full">
        <div className="bg-gray-300 animate-pulse w-full h-full rounded-md" />
      </div>

      {/* Main Content */}
      <div className="w-full sm:w-2/3 md:w-5/12 lg:w-1/2 h-full p-2 space-y-2">
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={index}
            className="h-16 bg-gray-300 rounded-md animate-pulse"
          />
        ))}
      </div>

      {/* Right Sidebar - hidden on <md, visible on md+ */}
      <div className="hidden md:block md:w-1/3 lg:w-1/4 h-full">
        <div className="bg-gray-300 animate-pulse w-full h-full rounded-md" />
      </div>

    </div>
  );
};


// export const AnalyticLoader = ({ text = 'Loading...' }) => {
//   return (
//     <div className="flex flex-col items-center justify-center py-12">
//       {/* Spinner */}
//       <div className="relative w-16 h-16">
//         <div className="absolute inset-0 rounded-full border-4 border-gray-800"></div>
//         <div className="absolute inset-0 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin"></div>
//       </div>

//       {/* Loading text */}
//       <p className="mt-4 text-cyan-400 text-base font-medium animate-pulse tracking-wide">
//         {text}
//       </p>
//     </div>
//   );
// };

export const AnalyticLoader = ({ text = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      
      {/* Spinner */}
      <div className="relative w-20 h-20">
        {/* Outer Circle */}
        <div className="absolute inset-0 rounded-full border-4 border-gray-700 opacity-40"></div>
        
        {/* Spinning Arc */}
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-500 border-r-blue-400 animate-spin-slow"></div>
      </div>

      {/* Loading text */}
      <p className="mt-6 text-blue-400 text-lg font-semibold tracking-wide select-none animate-pulse">
        {text}
      </p>

      {/* Extra subtle pulse circle */}
      <span className="block mt-6 w-6 h-6 rounded-full bg-blue-500 opacity-30 animate-ping"></span>

      <style jsx>{`
        /* Slow spin animation */
        @keyframes spin-slow {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 2s linear infinite;
        }
      `}</style>
    </div>
  );
};



export const SummaryLoader = ({ text = "Summarizing..." }) => {
  return (
    <div className="flex items-center gap-5 bg-violet-100 rounded-xl px-6 py-3 shadow-lg max-w-md mx-auto select-none">
      <div className="w-8 h-8 border-4 border-transparent border-t-violet-600 border-l-violet-400 rounded-full animate-spin shadow-[0_0_8px_rgba(124,58,237,0.5)]"></div>
      <span className="text-violet-700 font-semibold text-lg animate-pulse tracking-wide">
        {text}
      </span>
    </div>
  );
};






