export default function Card({ children, className = '', hover = false }) {
  return (
    <div
      className={`rounded-2xl p-6 border border-white/8 ${hover ? 'card-hover cursor-pointer' : ''} ${className}`}
      style={{ background: 'rgba(20, 30, 50, 0.95)' }}
    >
      {children}
    </div>
  );
}
