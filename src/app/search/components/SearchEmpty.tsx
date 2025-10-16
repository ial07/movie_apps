import Image from "next/image";
import React from "react";

const SearchEmpty: React.FC = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-6 mt-20 h-screen">
      <Image src="/img/empty-search.svg" width={200} height={200} alt="Empty" />
      <span className="text-md font-bold text-white">Data Not Found</span>
      <span className="text-sm text-neutral-400">Try other keywords</span>
    </div>
  );
};

export default SearchEmpty;
