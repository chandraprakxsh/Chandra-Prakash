import { motion } from 'framer-motion'

const variants = {
  initial: { opacity: 0, y: 16 },
  enter:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } },
  exit:    { opacity: 0, y: -12, transition: { duration: 0.28, ease: [0.4, 0, 0.2, 1] } },
}

export default function PageTransition({ children }) {
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="enter"
      exit="exit"
      style={{ paddingTop: 'calc(var(--navbar-h) + 24px)' }}
    >
      {children}
    </motion.div>
  )
}
