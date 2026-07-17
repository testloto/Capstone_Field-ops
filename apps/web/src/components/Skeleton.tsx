import './Skeleton.css';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  className?: string;
}

export default function Skeleton({ width = '100%', height = 14, className = '' }: SkeletonProps) {
  return (
    <span className={`skeleton ${className}`.trim()} style={{ width, height }} aria-hidden="true" />
  );
}
