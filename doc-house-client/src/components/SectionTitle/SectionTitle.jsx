const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="text-center my-12">
      <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-wide">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-gray-400 text-sm md:text-base max-w-lg mx-auto">
          {subtitle}
        </p>
      )}
      <div className="mt-4 w-24 h-[2px] bg-blue-500 mx-auto rounded-full"></div>
    </div>
  );
};

export default SectionTitle;
