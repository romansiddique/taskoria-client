const PrimaryButton = ({ className, children }) => {
  return (
    <button className={`bg-[#347f77] px-2 md:px-4 py-2 text-white font-semibold text-sm md:text-base hover:bg-[#144d48] hover:cursor-pointer transition-all ${className}`}>
      {children}
    </button>
  );
};

export default PrimaryButton;
