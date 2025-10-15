import React, { useState } from "react";
import { Loader2, User } from "lucide-react";

const PhotoCard = ({ photo, onClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105 hover:shadow-xl"
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-gray-200">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
          </div>
        )}
        <img
          src={`https://picsum.photos/id/${photo.id}/400/400`}
          alt={`Photo by ${photo.author}`}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity" />
      </div>

      {/* Author Info */}
      <div className="p-4">
        <div className="flex items-center gap-2 text-gray-700">
          <User className="w-4 h-4 flex-shrink-0" />
          <p className="text-sm font-medium truncate">{photo.author}</p>
        </div>
      </div>
    </div>
  );
};

export default PhotoCard;
