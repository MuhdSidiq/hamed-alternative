// /**
//  * PageHero — reusable parallax hero for interior pages.
//  * Props:
//  *   bgImage    string  – URL for the background image
//  *   eyebrow    string  – small label above the title (optional)
//  *   title      string  – main heading (h1)
//  *   subtitle   string  – paragraph below title (optional)
//  *   children           – optional slot for CTA buttons etc.
//  */
export default function PageHero({ bgImage, eyebrow, title, subtitle, children }) {
  return (
    <section
      className="relative min-h-[60vh] md:min-h-[70vh] flex items-end pb-16 md:pb-20 bg-cover bg-[center_55%] md:bg-fixed"
      style={{
        
        backgroundImage: `linear-gradient(to right, rgba(10,37,64,0.70) 0%, rgba(10,37,64,0.50) 50%, transparent 100%), linear-gradient(to top, rgba(10,37,64,0.8) 0%, transparent 40%), url('${bgImage}')`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl text-white space-y-4 md:space-y-6">
          {eyebrow && (
            <p className="text-brand-purple-light font-bold uppercase tracking-widest text-xs md:text-sm">
              {eyebrow}
            </p>
          )}
          <h1 className="text-3xl md:text-6xl font-semibold leading-tight">{title}</h1>
          {subtitle && (
            <p className="text-base md:text-xl text-gray-100 max-w-2xl leading-relaxed opacity-90">
              {subtitle}
            </p>
          )}
          {children && <div className="flex flex-col sm:flex-row gap-4 pt-4">{children}</div>}
        </div>
      </div>
    </section>
  );
}



// export default function PageHero({ bgImage, eyebrow, title, subtitle, children }) {
//   // 1. State to track how far the user has scrolled
//   const [scrollOffset, setScrollOffset] = useState(0);

//   // 2. Effect to update the scroll offset when scrolling
//   useEffect(() => {
//     const handleScroll = () => {
//       // Multiply by a decimal to control the "speed" of the parallax.
//       // 0.4 means the background moves at 40% the speed of the user scrolling.
//       setScrollOffset(window.scrollY * 0.4);
//     };

//     window.addEventListener('scroll', handleScroll);
    
//     // Cleanup the listener when the component unmounts
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <section className="relative overflow-hidden min-h-[60vh] md:min-h-[70vh] flex items-end pb-16 md:pb-20">
      
//       {/* 3. The Rotated Layer with JS Parallax */}
//       <div 
//         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-6 z-0 bg-cover"
//         style={{ 
//           backgroundImage: `url('${bgImage}')`,
//           // We start at your preferred 30% crop, and inject the scroll offset!
//           backgroundPosition: `50% calc(30% + ${scrollOffset}px)`,
//           // willChange tells the browser to hardware-accelerate this element for smooth scrolling
//           willChange: 'background-position' 
//         }}
//       />

//       {/* Fixed Gradient Overlay */}
//       <div 
//         className="absolute inset-0 z-0 pointer-events-none"
//         style={{
//           backgroundImage: `linear-gradient(to right, rgba(10,37,64,0.70) 0%, rgba(10,37,64,0.50) 50%, transparent 100%), linear-gradient(to top, rgba(10,37,64,0.8) 0%, transparent 40%)`,
//         }}
//       />

//       {/* Content Wrapper */}
//       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
//         <div className="max-w-3xl text-white space-y-4 md:space-y-6">
//           {eyebrow && (
//             <p className="text-brand-purple-light font-bold uppercase tracking-widest text-xs md:text-sm">
//               {eyebrow}
//             </p>
//           )}
//           <h1 className="text-3xl md:text-6xl font-semibold leading-tight">{title}</h1>
//           {subtitle && (
//             <p className="text-base md:text-xl text-gray-100 max-w-2xl leading-relaxed opacity-90">
//               {subtitle}
//             </p>
//           )}
//           {children && <div className="flex flex-col sm:flex-row gap-4 pt-4">{children}</div>}
//         </div>
//       </div>
//     </section>
//   );
// }