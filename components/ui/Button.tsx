'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  href?: string
  asLink?: boolean
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  href,
  asLink = false,
  onClick,
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const baseStyles = 'font-display font-medium transition-all duration-300 ease-out-expo inline-flex items-center justify-center gap-2.5 focus:outline-none focus:ring-2 focus:ring-mw-orange focus:ring-offset-2 focus:ring-offset-mw-black relative overflow-hidden group'
  
  const variants = {
    primary: 'bg-mw-orange text-mw-white shadow-glow-orange hover:shadow-glow-orange-lg hover:scale-[1.02] active:scale-[0.98]',
    secondary: 'border-2 border-mw-stone/30 text-mw-white hover:border-mw-orange hover:text-mw-orange hover:shadow-glow-orange backdrop-blur-sm bg-mw-white/5',
    ghost: 'text-mw-stone hover:text-mw-orange',
  }
  
  const sizes = {
    sm: 'px-5 py-2.5 text-sm rounded-2xl',
    md: 'px-7 py-3.5 text-base rounded-2xl',
    lg: 'px-9 py-4 text-lg rounded-3xl',
  }
  
  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`
  
  const content = (
    <>
      {/* Hover shine effect */}
      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {/* Content */}
      <span className="relative z-10 flex items-center gap-2.5">
        {children}
      </span>
    </>
  )
  
  if (asLink && href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: variant === 'ghost' ? 1 : 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {content}
      </motion.a>
    )
  }
  
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      whileHover={{ scale: variant === 'ghost' ? 1 : 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {content}
    </motion.button>
  )
}
