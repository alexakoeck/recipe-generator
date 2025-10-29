import React from 'react';

type IconProps = {
  className?: string;
};

export const UploadIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
  </svg>
);

export const DownloadIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
  </svg>
);

export const RetryIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 11.664 0l3.181-3.183m-11.664 0-3.182-3.182m11.664 0-3.181 3.182" />
  </svg>
);

export const BackIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
  </svg>
);

export const ChefHatIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M18.28,8.96C18.14,8.4,17.64,8,17.06,8h-2.12c-0.29,0-0.56,0.13-0.74,0.36L12.5,10.5c-0.1,0.12-0.26,0.18-0.42,0.18h-0.16 c-0.16,0-0.32-0.06-0.42-0.18L9.8,8.36C9.62,8.13,9.35,8,9.06,8H6.94C6.36,8,5.86,8.4,5.72,8.96l-2.6,9.36 C3.01,18.77,3.34,19,3.8,19h16.4c0.46,0,0.79-0.23,0.68-0.68L18.28,8.96z" />
        <path d="M12,1.25C9.76,1.25,8.13,2.5,8,4.5c0,0.83,0.67,1.5,1.5,1.5S11,5.33,11,4.5c0-0.28,0.22-0.5,0.5-0.5s0.5,0.22,0.5,0.5 C12,5.33,12.67,6,13.5,6S15,5.33,15,4.5c0-2-1.76-3.25-4-3.25C11.3,1.25,11.65,1.25,12,1.25z" />
        <path d="M7.5,6C8.33,6,9,5.33,9,4.5C9,3.67,8.33,3,7.5,3S6,3.67,6,4.5C6,5.33,6.67,6,7.5,6z" />
        <path d="M16.5,6c0.83,0,1.5-0.67,1.5-1.5C18,3.67,17.33,3,16.5,3S15,3.67,15,4.5C15,5.33,15.67,6,16.5,6z" />
    </svg>
);

export const RecipeBookIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
  </svg>
);

export const ShoppingCartIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c.51 0 .962-.328 1.093-.828l3.028-9.083a.75.75 0 0 0-.143-.882A.75.75 0 0 0 21.25 3H4.883" />
  </svg>
);
