'use client'

import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  href?: string
  asLink?: boolean
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  href,
  asLink = false,
  ...props
}: ButtonProps) {
  const baseStyles = 'font-display font-medium transition-all duration-200 inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-3 focus:ring-mw-orange focus:ring-offset-2'
  
  const variants = {
    primary: 'bg-mw-orange text-mw-white hover:bg-mw-ember hover:glow-orange',
    secondary: 'border-2 border-mw-stone text-mw-stone hover:border-mw-orange hover:text-mw-orange',
    ghost: 'text-mw-charcoal hover:text-mw-orange',
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }
  
  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`
  
  if (asLink && href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }
  
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
