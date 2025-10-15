import React, { useState, useEffect } from "react";
import { Loader2, AlertCircle, ArrowLeft, User, Camera } from "lucide-react";

const PhotoDetail = ({ photoId, onBack }) => {
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const fetchPhotoDetails = async () => {
      setLoading(true);
      setError(null);
      setImageLoaded(false);

      try {
        const response = await fetch(
          "https://picsum.photos/v2/list?page=1&limit=1000"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch photo details");
        }

        const data = await response.json();
        const foundPhoto = data.find((p) => p.id === photoId);

        if (foundPhoto) {
          setPhoto(foundPhoto);
        } else {
          throw new Error("Photo not found");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (photoId) {
      fetchPhotoDetails();
    }
  }, [photoId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error || !photo) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Error Loading Photo
        </h2>
        <p className="text-gray-600 mb-6">{error || "Photo not found"}</p>
        <button
          onClick={onBack}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Back to Gallery
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Gallery</span>
          </button>
        </div>
      </div>

      {/* Photo Detail Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          {/* Full Size Image */}
          <div className="relative bg-gray-200" style={{ minHeight: "400px" }}>
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 className="w-12 h-12 animate-spin text-gray-400" />
              </div>
            )}
            <img
              src={`https://picsum.photos/id/${photo.id}/1200/800`}
              alt={`Photo by ${photo.author}`}
              className={`w-full h-auto transition-opacity duration-300 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
            />
          </div>

          {/* Photo Information */}
          <div className="p-8">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Photo #{photo.id}
              </h1>
              <p className="text-gray-600">
                A beautiful photograph from the Lorem Picsum collection
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Author */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Photographer
                  </p>
                  <p className="text-lg font-semibold text-gray-900">
                    {photo.author}
                  </p>
                </div>
              </div>

              {/* Dimensions */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Camera className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Dimensions
                  </p>
                  <p className="text-lg font-semibold text-gray-900">
                    {photo.width} × {photo.height}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">
                About this photo
              </h3>
              <p className="text-gray-700 leading-relaxed">
                This stunning image is part of the Lorem Picsum collection,
                captured by talented photographer {photo.author}. The photo
                showcases exceptional composition and visual appeal, perfect for
                use in various creative projects and designs.
              </p>
            </div>

            {/* Download Link */}
            <div className="mt-6">
              <a
                href={photo.download_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                View Original Photo
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoDetail;
