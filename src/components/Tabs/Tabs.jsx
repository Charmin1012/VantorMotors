'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

const easing = [0.25, 0.46, 0.45, 0.94];

const Tabs = ({ 
  activeTab, 
  onTabChange, 
  tabs, 
  sliderRef 
}) => {
  const containerRef = useRef(null);
  const [sliderPosition, setSliderPosition] = useState({ width: 0, left: 0 });

  const updateSliderPosition = useCallback(() => {
    const activeIndex = tabs.findIndex(tab => tab.toLowerCase() === activeTab);
    const activeTabEl = sliderRef.current[activeIndex];
    
    if (activeTabEl && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const tabRect = activeTabEl.getBoundingClientRect();
      
      setSliderPosition({
        width: tabRect.width,
        left: tabRect.left - containerRect.left
      });
    }
  }, [activeTab, tabs]);

  useEffect(() => {
    updateSliderPosition();
  }, [activeTab, updateSliderPosition]);

  useEffect(() => {
    const handleResize = () => {
      updateSliderPosition();
    };
    
    window.addEventListener('resize', handleResize);
    const timeout = setTimeout(updateSliderPosition, 100);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeout);
    };
  }, [updateSliderPosition]);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-t border-orange-400/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-center py-4 sm:py-5">
         <div 
           ref={containerRef}
           className="relative inline-flex border border-orange-400/40 rounded-2xl overflow-hidden bg-black/50 backdrop-blur-md max-w-full"
         >
           {/* Sliding Orange Background */}
           <motion.div
             className="absolute top-0 bottom-0 bg-gradient-to-r from-orange-500 via-orange-400 to-orange-500 z-10"
             animate={{ 
               width: sliderPosition.width, 
               x: sliderPosition.left 
             }}
             transition={{ 
               type: "spring", 
               stiffness: 400, 
               damping: 30,
               mass: 0.8
             }}
             initial={false}
             style={{
               boxShadow: '0 0 20px rgba(255, 147, 0, 0.4)'
             }}
           />
          
           {/* Tab Buttons */}
           <div className="relative flex">
             {tabs.map((tab, index) => (
               <div key={tab} className="relative">
                 {index > 0 && (
                   <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-6 sm:h-7 bg-orange-400/30 z-30" />
                 )}
                 <button
                   ref={(el) => {
                     if (sliderRef.current) sliderRef.current[index] = el;
                   }}
                   onClick={() => onTabChange(tab)}
                   className={`relative px-3 py-2.5 sm:px-4 sm:py-3 lg:px-5 font-bold tracking-[0.15em] uppercase text-xs sm:text-sm font-mono transition-all duration-300 flex items-center justify-center min-w-[80px] sm:min-w-[100px] lg:min-w-[120px] h-11 sm:h-12 z-20 ${
                     activeTab === tab.toLowerCase()
                       ? 'text-black' 
                       : 'text-orange-300/70 hover:text-orange-200/90'
                   }`}
                 >
                   {tab}
                 </button>
               </div>
             ))}
           </div>
         </div>
        </div>
      </div>
    </div>
  );
};

export default Tabs;
