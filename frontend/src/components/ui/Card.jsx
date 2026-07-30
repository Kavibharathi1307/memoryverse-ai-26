export default function Card({ children, className = '', hover = true, glow = false, ...props }) {
  return (
    <div
      className={`glass-card p-5 ${hover ? 'glass-hover' : ''} ${
        glow ? 'shadow-lg shadow-primary-500/5' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
