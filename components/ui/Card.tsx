import { type ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl2 border border-nude/60 bg-white/80 p-6 shadow-card backdrop-blur-sm sm:p-8 ${className}`}
    >
      {children}
    </div>
  );
}
