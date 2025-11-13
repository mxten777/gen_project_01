import React from 'react';
import { motion, MotionProps } from 'framer-motion';

interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, keyof MotionProps> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  animate?: boolean;
  layoutId?: string;
}

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface CardBodyProps {
  children: React.ReactNode;
  className?: string;
}

interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> & {
  Header: React.FC<CardHeaderProps>;
  Body: React.FC<CardBodyProps>;
  Footer: React.FC<CardFooterProps>;
} = ({ 
  children, 
  className = '', 
  hover = false,
  padding = 'md',
  animate = true,
  layoutId,
  ...props
}) => {
  const paddingClasses = {
    none: '',
    sm: 'p-4 sm:p-5 lg:p-6',
    md: 'p-5 sm:p-6 lg:p-8',
    lg: 'p-6 sm:p-8 lg:p-10'
  };
  
  const baseClasses = `
    bg-white dark:bg-gray-700
    border border-gray-200 dark:border-gray-600
    rounded-xl shadow-sm
    ${paddingClasses[padding]}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const motionProps = animate ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3, ease: 'easeOut' },
    ...(hover && {
      whileHover: { 
        y: -2,
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
        transition: { duration: 0.2 }
      }
    }),
    layoutId
  } : {};
  
  return (
    <motion.div 
      className={baseClasses} 
      {...motionProps}
      {...props}
    >
      {children}
    </motion.div>
  );
};

const CardHeader: React.FC<CardHeaderProps> = ({ children, className = '' }) => {
  const classes = `px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 dark:border-gray-700 ${className}`;
  return (
    <div className={classes}>
      {children}
    </div>
  );
};

const CardBody: React.FC<CardBodyProps> = ({ children, className = '' }) => {
  const classes = `p-3 sm:p-4 lg:p-6 ${className}`;
  return (
    <div className={classes}>
      {children}
    </div>
  );
};

const CardFooter: React.FC<CardFooterProps> = ({ children, className = '' }) => {
  const classes = `px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200 dark:border-gray-700 ${className}`;
  return (
    <div className={classes}>
      {children}
    </div>
  );
};

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

export default Card;
