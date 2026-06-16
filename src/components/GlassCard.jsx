import React from 'react';

/**
 * GlassCard - A premium glassmorphic card wrapper.
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Content of the card
 * @param {string} [props.className] - Additional Tailwind CSS classes
 * @param {boolean} [props.hoverEffect=true] - Whether to apply translate and border-glow hover effects
 * @param {boolean} [props.glow=false] - Whether to show a permanent subtle backing glow
 * @param {string} [props.glowColor='rgba(99, 102, 241, 0.15)'] - Custom color for backing glow
 */
export default function GlassCard({
  children,
  className = '',
  hoverEffect = true,
  glow = false,
  glowColor = 'rgba(99, 102, 241, 0.15)',
  ...props
}) {
  return (
    <div
      className={`
        glass-panel 
        rounded-2xl 
        p-6 
        relative 
        overflow-hidden
        ${hoverEffect ? 'glass-panel-hover glass-card-glow' : ''}
        ${className}
      `}
      style={glow ? { boxShadow: `0 0 40px 0 ${glowColor}` } : {}}
      {...props}
    >
      {/* Dynamic light refraction reflection line inside */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
      
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
