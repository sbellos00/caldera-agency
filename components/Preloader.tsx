'use client'

import { motion } from 'framer-motion'

/* Intro curtain (stair-wipe) for the homepage and /landing.
   About 2.2s in total. The time goes to the movement rather than to waiting:
   the logo eases in, then fades while the stairs are already opening, and each
   stair overlaps its neighbours so the wipe reads as one continuous wave.
   Render it inside <AnimatePresence> and unmount it after PRELOADER_HOLD_MS. */

/** How long the logo is up before the curtain starts to open. */
export const PRELOADER_HOLD_MS = 1000

const STAIRS = 10
const stairTransition = (i: number) => ({ duration: 0.8, delay: 0.1 + 0.03 * i, ease: [0.76, 0, 0.24, 1] as const })

function Stairs({ side }: { side: 'top' | 'bottom' }) {
  return (
    <div className={`pointer-events-none fixed left-0 z-[2] flex h-[calc(50vh+1px)] ${side === 'top' ? 'top-0' : 'bottom-0'}`}>
      {Array.from({ length: STAIRS }, (_, i) => (
        // Scaled rather than resized, so the browser can animate it without re-laying
        // out the page. The 1px overlap hides hairlines between the stairs.
        <motion.div key={i} initial={{ scaleY: 1 }} exit={{ scaleY: 0 }} transition={stairTransition(i)}
          className="h-full w-[calc(10vw+1px)] -mr-px shrink-0"
          style={{ backgroundColor: 'var(--primary-blue)', transformOrigin: side, willChange: 'transform' }} />
      ))}
    </div>
  )
}

export default function Preloader() {
  return (
    <motion.div className="fixed inset-0 z-[200] overflow-hidden">
      <div className="absolute z-10 flex h-full w-full items-center justify-center px-6 text-center">
        <motion.h1
          className="caldera-logo text-5xl sm:text-6xl md:text-7xl font-medium tracking-tight text-white"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
          exit={{ opacity: 0, y: -12, transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } }}
        >
          caldera.agency
        </motion.h1>
      </div>
      <Stairs side="top" />
      <Stairs side="bottom" />
    </motion.div>
  )
}
