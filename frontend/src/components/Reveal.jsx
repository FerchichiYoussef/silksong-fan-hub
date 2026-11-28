// Scroll-triggered entrances, used sparingly on headings and feature pieces (never on every card).
// Under reduced motion everything renders in place with no animation.
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT } from '../config/site.js';

export function Reveal({ as = 'div', delay = 0, y = 26, children, className, ...rest }) {
  const reduced = useReducedMotion();
  const Tag = motion[as];
  if (reduced) {
    const Plain = as;
    return <Plain className={className} {...rest}>{children}</Plain>;
  }
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE_OUT }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Heading whose words rise out of a stitched line, one after another. */
export function SplitHeading({ as = 'h2', text, className, id, delay = 0, onLoad = false }) {
  const reduced = useReducedMotion();
  const Tag = as;
  if (reduced) return <Tag className={className} id={id}>{text}</Tag>;
  const words = text.split(' ');
  const trigger = onLoad ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } };
  return (
    <motion.div initial="hide" {...trigger} style={{ display: 'contents' }}>
      <Tag className={className} id={id} aria-label={text}>
        {words.map((w, i) => (
          <span key={i} aria-hidden="true">
            <span className="split-word">
              <motion.span
                className="split-word__inner"
                variants={{ hide: { y: '108%' }, show: { y: '0%' } }}
                transition={{ duration: 1, delay: delay + i * 0.06, ease: EASE_OUT }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </Tag>
    </motion.div>
  );
}
