import React, { useState, useEffect, useCallback, useRef } from "react";
import { Camera, Loader2, AlertCircle } from "lucide-react";
import PhotoCard from "./PhotoCard";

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

export default PhotoList;
