const Logo = ({ className = 'h-11 w-11' }: { className?: string }) => {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <img 
        src="/IMG-20260414-WA0042_024908-removebg-preview.png"
        alt="DISN Logo"
        className="w-full h-full object-contain drop-shadow-sm hover:drop-shadow-md transition-all duration-200"
      />
    </div>
  );
};

export default Logo;