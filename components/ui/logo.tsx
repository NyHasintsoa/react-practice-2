function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-sm">DS</span>
      </div>
      <span className="font-bold text-xl text-primary transition-all duration-100">
        DigitalSuite
      </span>
    </div>
  );
}

export default Logo;
