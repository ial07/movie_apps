import React from "react";
import { X } from "lucide-react";

type TrailerFrameProps = {
  videoKey: string;
  setShowTrailer: (value: boolean) => void;
};

const TrailerFrame: React.FC<TrailerFrameProps> = ({
  videoKey,
  setShowTrailer,
}) => {
  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
      <div className="relative w-[90%] md:w-[800px] aspect-video">
        <iframe
          src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
          title="Movie Trailer"
          allowFullScreen
          className="w-full h-full rounded-lg"
        ></iframe>

        <button
          onClick={() => setShowTrailer(false)}
          className="absolute top-2 right-2 text-white bg-black/60 rounded-full p-2 cursor-pointer"
        >
          <X />
        </button>
      </div>
    </div>
  );
};

export default TrailerFrame;
