import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const variantClasses = {
  default:
    'bg-accent text-white shadow-extruded hover:shadow-extruded-hover active:shadow-[inset_3px_3px_6px_rgba(0,0,0,0.3),inset_-3px_-3px_6px_rgba(255,255,255,0.2)]',
  outline:
    'bg-card text-foreground shadow-extruded-small hover:shadow-extruded active:shadow-inset-small',
  secondary:
    'bg-card text-foreground shadow-extruded hover:shadow-extruded-hover active:shadow-inset',
};

const sizeClasses = {
  default: 'h-12 px-6 py-3 text-base',
  sm: 'h-10 px-4 text-sm rounded-xl',
  lg: 'h-14 px-10 text-lg',
};

export const buttonClassName = ({ variant = 'default', size = 'default', className = '' } = {}) =>
  twMerge(
    clsx(
      'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-bold transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:-translate-y-[1px] active:translate-y-[0.5px] cursor-pointer',
      variantClasses[variant] || variantClasses.default,
      sizeClasses[size] || sizeClasses.default,
      className
    )
  );
