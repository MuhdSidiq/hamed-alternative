/**
 * CTABanner — full-width image CTA section.
 * Props:
 *   bgImage    string  – background image URL
 *   title      string  – large heading
 *   subtitle   string  – supporting text (optional)
 *   ctaText    string  – button label
 *   ctaHref    string  – button URL
 */
export default function CTABanner({
  bgImage = "/assets/CTA.webp",
  title = "Ready to begin your child's journey",
  subtitle = "Start your application today and discover the difference that excellence in Islamic education can make.",
  ctaText = "Enrol now",
  ctaHref = "https://registration.of.abedeen.edu.my/",
}) {
  return (
    <section
      className="py-24 flex flex-col items-center justify-center text-center px-4 bg-cover bg-center relative"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(10,37,64,0.9), rgba(10,37,64,0.95)), url('${bgImage}')`,
      }}
    >
      {/* subtle purple overlay */}
      <div className="absolute inset-0 bg-brand-purple/5 pointer-events-none" />

      <div className="max-w-3xl space-y-6 relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold underline decoration-brand-purple decoration-4 underline-offset-8 text-white leading-tight">{title}<span className="text-brand-purple-light">?</span></h2>
        {subtitle && <p className="text-xl text-gray-200 max-w-2xl mx-auto">{subtitle}</p>}
        <div className="pt-4">
          <a
            href={ctaHref}
            className="inline-block px-10 py-2 bg-[#D0FF00] text-brand-navy text-lg font-bold rounded-lg hover:bg-[#bce600] transition shadow-md"
          >
            {ctaText}
          </a>
        </div>
      </div>
    </section>
  );
}



// import { motion } from "framer-motion";
// import { useState } from "react";
// import { useInView } from "react-intersection-observer";

// export default function CTABanner({
//   bgImage = "/assets/CTA.webp",
//   title = "Ready to begin your child's journey",
//   subtitle = "Start your application today and discover the difference that excellence in Islamic education can make.",
//   ctaText = "Enrol now",
//   ctaHref = "https://registration.of.abedeen.edu.my/",
// }) {
//   const [hovered, setHovered] = useState(false);

//   const { ref, inView } = useInView({
//     triggerOnce: true,
//     threshold: 0.4,
//   });

//   const trigger = hovered || inView;

//   const wiggle = {
//     rotate: [0, 12, -10, 8, -6, 3, 0],
//     y: [0, -2, 2, -1, 0],
//   };

//   return (
//     <section
//       ref={ref}
//       className="py-24 flex flex-col items-center justify-center text-center px-4 bg-cover bg-center relative"
//       style={{
//         backgroundImage: `linear-gradient(to bottom, rgba(10,37,64,0.9), rgba(10,37,64,0.95)), url('${bgImage}')`,
//       }}
//     >
//       {/* subtle purple overlay */}
//       <div className="absolute inset-0 bg-brand-purple/5 pointer-events-none" />

//       <div className="max-w-3xl space-y-6 relative z-10">
//         <h2
//           className="text-4xl md:text-6xl font-bold underline decoration-brand-purple decoration-4 underline-offset-8 text-white leading-tight"
//           onMouseEnter={() => setHovered(true)}
//           onMouseLeave={() => setHovered(false)}
//         >
//           {title}
//           <motion.span
//             className="text-brand-purple-light inline-block ml-1"
//             animate={trigger ? wiggle : { rotate: 0, y: 0 }}
//             transition={{
//               duration: 0.6,
//               ease: [0.34, 1.56, 0.64, 1],
//               delay: inView ? 0.2 : 0,
//             }}
//           >
//             ?
//           </motion.span>
//         </h2>

//         {subtitle && (
//           <p className="text-xl text-gray-200 max-w-2xl mx-auto">
//             {subtitle}
//           </p>
//         )}

//         <div className="pt-4">
//           <motion.a
//             href={ctaHref}
//             onMouseEnter={() => setHovered(true)}
//             onMouseLeave={() => setHovered(false)}
//             className="inline-block px-10 py-2 bg-[#D0FF00] text-brand-navy text-lg font-bold rounded-lg shadow-md"
//             whileHover={{
//               scale: 1.05,
//               backgroundColor: "#bce600",
//               transition: { duration: 0.2 },
//             }}
//             whileTap={{ scale: 0.97 }}
//           >
//             {ctaText}
//           </motion.a>
//         </div>
//       </div>
//     </section>
//   );
// }