import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Download as LucideDownload, 
  Maximize2, 
  X, 
  Filter, 
  ChevronLeft, 
  ChevronRight,
  Calendar,
  MapPin
} from 'lucide-react';
import { MOCK_EVENTS } from '../constants';
import { cn } from '../lib/utils';
import Lightbox from "yet-another-react-lightbox";
import Download from "yet-another-react-lightbox/plugins/download";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

export default function Gallery() {
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [filter, setFilter] = useState('All');

  // Flatten all gallery images from mock events
  const allImages = MOCK_EVENTS.flatMap(event => 
    (event.gallery || []).map(img => ({
      url: img,
      eventTitle: event.title,
      eventDate: event.date,
      category: event.category
    }))
  );

  const filteredImages = filter === 'All' 
    ? allImages 
    : allImages.filter(img => img.category === filter);

  const categories = ['All', 'Academic', 'Social', 'Sports', 'Workshop', 'Cultural'];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="mb-12">
        <h1 className="text-4xl font-display font-bold text-slate-900">Campus Memory Wall</h1>
        <p className="text-slate-500 mt-2">Hand-picked highlights from across all campus events</p>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-6 mb-8 scrollbar-hide">
        <div className="flex items-center px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-500 mr-2">
          <Filter size={18} className="mr-2" />
          <span className="text-sm font-bold">Filter</span>
        </div>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={cn(
              "px-6 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all",
              filter === cat 
                ? "bg-primary text-white shadow-lg shadow-primary/20" 
                : "bg-white border border-slate-200 text-slate-600 hover:border-primary hover:text-primary"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry-style Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredImages.map((img, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative group rounded-3xl overflow-hidden bg-slate-100 break-inside-avoid shadow-sm hover:shadow-xl transition-all duration-500"
          >
            <img 
              src={img.url} 
              alt={img.eventTitle}
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 p-6 flex flex-col justify-end">
              <span className="inline-block w-fit px-3 py-1 rounded-full bg-primary/20 backdrop-blur-md text-primary text-[10px] font-bold uppercase tracking-widest mb-2 border border-primary/20">
                {img.category}
              </span>
              <h3 className="text-white font-bold text-lg mb-1">{img.eventTitle}</h3>
              <div className="flex items-center text-slate-400 text-xs mb-6">
                <Calendar size={12} className="mr-1" />
                <span>{img.eventDate}</span>
              </div>
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => { setPhotoIndex(idx); setIsOpen(true); }}
                  className="flex-1 py-3 bg-white text-slate-900 rounded-xl text-center text-xs font-bold hover:bg-slate-50 transition-colors flex items-center justify-center shadow-lg"
                >
                  <Maximize2 size={14} className="mr-2" /> View Full
                </button>
                <a 
                  href={img.url}
                  download
                  onClick={e => e.stopPropagation()}
                  className="p-3 bg-primary text-white rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20"
                >
                  <Download size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Lightbox
        open={isOpen}
        close={() => setIsOpen(false)}
        index={photoIndex}
        slides={filteredImages.map(img => ({ 
          src: img.url,
          title: img.eventTitle,
          description: `${img.category} • ${img.eventDate}`
        }))}
        plugins={[Download, Zoom, Thumbnails]}
      />
    </motion.div>
  );
}
