import React, { useEffect, useRef } from 'react';

const YANDEX_MAP_API = 'https://api-maps.yandex.ru/2.1/?lang=ru_RU';

function Contacts2Map() {
  const mapRef = useRef(null);

  useEffect(() => {

    if (!window.ymaps) {
      const script = document.createElement('script');
      script.src = YANDEX_MAP_API;
      script.onload = initMap;
      document.body.appendChild(script);
    } else {
      initMap();
    }

    function initMap() {
      window.ymaps.ready(() => {
        const map = new window.ymaps.Map(mapRef.current, {
          center: DEFAULT_COORDS,
          zoom: 12,
        });
        const placemark = new window.ymaps.Placemark(DEFAULT_COORDS, {
          balloonContent: 'Мы здесь!',
        });
        map.geoObjects.add(placemark);
      });
    }
  }, []);

  return (
    <div
      ref={mapRef}
      style={{ width: '100%', height: '400px', borderRadius: '12px', margin: '20px 0' }}
    />
  );
}

export default Contacts2Map;
