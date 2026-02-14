import React from 'react';
import './PrimaryButton.css';

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  leftIcon?: React.ReactNode;
  children: React.ReactNode;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({ leftIcon, children, ...props }) => (
  <button className="primary-btn" {...props}>
    {leftIcon && <span className="primary-btn__icon">{leftIcon}</span>}
    <span>{children}</span>
  </button>
);

export default PrimaryButton;
