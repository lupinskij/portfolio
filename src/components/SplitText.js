import { motion } from 'framer-motion'

export function SplitText({ children, wrapperClassName, ...motionProps }) {
  const words = children.split(' ')

  return words.map((word, index) => (
    <div
      key={children + index}
      className={wrapperClassName}
      style={{ display: 'inline-block', overflow: 'hidden' }}
    >
      <motion.div
        {...motionProps}
        style={{ display: 'inline-block', willChange: 'transform' }}
        custom={index}
        className="txt"
      >
        {word + (index < words.length - 1 ? '\u00A0' : '')}
      </motion.div>
    </div>
  ))
}
