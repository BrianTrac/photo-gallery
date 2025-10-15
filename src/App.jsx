import React, { useState, useEffect, useCallback, useRef } from "react";
import { Camera, User, ArrowLeft, Loader2, AlertCircle } from "lucide-react";

// Main App Component with Routing
const App = () => {
  const [currentView, setCurrentView] = useState("list");
  const [selectedPhotoId, setSelectedPhotoId] = useState(null);

  const navigateToList = () => {
    setCurrentView("list");
    setSelectedPhotoId(null);
  };

  const navigateToDetail = (id) => {
    setCurrentView("detail");
    setSelectedPhotoId(id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentView === "list" ? (
        <PhotoList onPhotoClick={navigateToDetail} />
      ) : (
        <PhotoDetail photoId={selectedPhotoId} onBack={navigateToList} />
      )}
    </div>
  );
};

// Photo List Component with Infinite Scroll
const PhotoList = ({ onPhotoClick }) => {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const observerTarget = useRef(null);

  // Fetch photos from Lorem Picsum API
  const fetchPhotos = useCallback(
    async (pageNum) => {
      if (loading || !hasMore) return;

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `https://picsum.photos/v2/list?page=${pageNum}&limit=20`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch photos");
        }

        const data = await response.json();

        if (data.length === 0) {
          setHasMore(false);
        } else {
          setPhotos((prev) => [...prev, ...data]);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [loading, hasMore]
  );

  // Initial load
  useEffect(() => {
    fetchPhotos(1);
  }, []);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [hasMore, loading]);

  // Fetch new page when page number changes
  useEffect(() => {
    if (page > 1) {
      fetchPhotos(page);
    }
  }, [page, fetchPhotos]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Camera className="w-8 h-8 text-blue-600" />
          <h1 className="text-4xl font-bold text-gray-900">Photo Gallery</h1>
        </div>
        <p className="text-gray-600">
          Explore beautiful photos from Lorem Picsum
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {photos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            onClick={() => onPhotoClick(photo.id)}
          />
        ))}
      </div>

      {/* Loading Indicator */}
      {loading && (
        <div className="flex justify-center items-center py-8">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          <span className="ml-2 text-gray-600">Loading more photos...</span>
        </div>
      )}

      {/* End of List Message */}
      {!hasMore && photos.length > 0 && (
        <div className="text-center py-8 text-gray-500">
          <p>You've reached the end of the gallery!</p>
        </div>
      )}

      {/* Intersection Observer Target */}
      <div ref={observerTarget} className="h-10" />
    </div>
  );
};

// Individual Photo Card Component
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

// Photo Detail Component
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

export default App;
