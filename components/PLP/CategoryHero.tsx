'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

interface CategoryHeroProps {
  title: string
  descriptor?: string
  imageUrl?: string
  itemCount?: number
}

export default function CategoryHero({
  title,
  descriptor,
  imageUrl,
  itemCount
}: CategoryHeroProps) {
  const defaultImage = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&h=400&fit=crop'
  
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative w-full overflow-hidden rounded-lg h-40 md:h-50 lg:h-60"
      aria-label="Category hero banner"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={imageUrl || defaultImage}
          alt={title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-12">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-2"
        >
          {title}
        </motion.h1>
        
        {descriptor && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-base md:text-lg text-white/90 max-w-2xl"
          >
            {descriptor}
          </motion.p>
        )}
        
        {itemCount !== undefined && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-sm text-white/80 mt-2"
          >
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </motion.p>
        )}
      </div>


    </motion.section>
  )
}
