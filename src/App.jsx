import React, { useState } from "react";
import PhotoList from "./components/PhotoList";
import PhotoDetail from "./components/PhotoDetail";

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

export default App;
