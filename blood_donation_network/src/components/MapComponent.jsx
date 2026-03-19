import React, { useEffect, useRef } from 'react';

const MapComponent = ({ 
  center = [28.61, 77.23], 
  zoom = 12, 
  markers = [], 
  className = '', 
  style = { width: '100%', height: '100%', minHeight: '400px', borderRadius: '24px' } 
}) => {
  const mapRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    const initMap = () => {
      // Check if div still exists
      if (!document.getElementById('mappls-map')) return;

      if (!mapRef.current) {
        mapRef.current = new window.mappls.Map('mappls-map', {
          center: center,
          zoom: zoom,
          zoomControl: true,
          location: true
        });
      } else {
         // Update center if map already exists
         if (mapRef.current.setCenter) {
           mapRef.current.setCenter(center);
         }
      }

      // Clear existing markers
      if (markersRef.current.length > 0) {
        markersRef.current.forEach(m => {
          if (m.remove) m.remove();
        });
        markersRef.current = [];
      }

      // Add new markers
      if (markers && markers.length > 0) {
        markers.forEach(markerData => {
          try {
            const marker = new window.mappls.Marker({
              map: mapRef.current,
              position: { lat: markerData.lat, lng: markerData.lng },
              popupHtml: markerData.title ? `<div><b>${markerData.title}</b></div>` : undefined
            });
            markersRef.current.push(marker);
          } catch(e) {
            console.error("Error adding marker", e);
          }
        });
      }
    };

    if (window.mappls) {
      initMap();
    } else {
      window.initMap1 = initMap;
    }
  }, [markers, center, zoom]);

  return (
    <div id="mappls-map" className={className} style={style}></div>
  );
};

export default MapComponent;
