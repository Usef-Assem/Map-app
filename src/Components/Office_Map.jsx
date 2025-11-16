import React, { useEffect, useRef, useState } from 'react';
import Modal from './Modal';

function Mall_Map() {
  const [hoveredStore, setHoveredStore] = useState(null);
  const [selectedStore, setSelectedStore] = useState(null);
  const [scale, setScale] = useState(4.7);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const svgRef = useRef(null);

  const stores = [
    // FASHION ZONE (Top Left Wing) - 9 stores
    { 
      id: "zara", 
      shape: "polygon",
      points: "200,300 550,280 570,650 220,670",
      name: "ZARA", 
      desc: "Fashion & Apparel",
      zone: "Fashion",
      centroid: { x: 385, y: 475 },
      color: "#E8E8E8"
    },
    { 
      id: "hm", 
      shape: "polygon",
      points: "650,250 950,300 920,580 620,530",
      name: "H&M", 
      desc: "Fashion Retailer",
      zone: "Fashion",
      centroid: { x: 785, y: 415 },
      color: "#E8E8E8"
    },
    { 
      id: "uniqlo", 
      shape: "polygon",
      points: "200,750 450,730 480,980 230,1000",
      name: "Uniqlo", 
      desc: "Casual Wear",
      zone: "Fashion",
      centroid: { x: 340, y: 865 },
      color: "#E8E8E8"
    },
    { 
      id: "gap", 
      shape: "polygon",
      points: "550,780 750,750 780,950 580,980",
      name: "Gap", 
      desc: "American Casual",
      zone: "Fashion",
      centroid: { x: 665, y: 865 },
      color: "#E8E8E8"
    },
    { 
      id: "mango", 
      shape: "polygon",
      points: "1000,250 1250,280 1220,480 970,450",
      name: "Mango", 
      desc: "Contemporary Fashion",
      zone: "Fashion",
      centroid: { x: 1110, y: 365 },
      color: "#E8E8E8"
    },
    { 
      id: "pullbear", 
      shape: "polygon",
      points: "850,800 1050,820 1030,1000 830,980",
      name: "Pull&Bear", 
      desc: "Youth Fashion",
      zone: "Fashion",
      centroid: { x: 940, y: 900 },
      color: "#E8E8E8"
    },
    { 
      id: "bershka", 
      shape: "polygon",
      points: "620,630 850,650 830,800 600,780",
      name: "Bershka", 
      desc: "Trendy Fashion",
      zone: "Fashion",
      centroid: { x: 725, y: 715 },
      color: "#E8E8E8"
    },
    { 
      id: "massimo", 
      shape: "polygon",
      points: "200,1070 420,1050 450,1220 230,1240",
      name: "Massimo Dutti", 
      desc: "Premium Fashion",
      zone: "Fashion",
      centroid: { x: 325, y: 1145 },
      color: "#E8E8E8"
    },
    { 
      id: "victoriasecret", 
      shape: "polygon",
      points: "530,1050 730,1070 710,1240 510,1220",
      name: "Victoria's Secret", 
      desc: "Lingerie & Beauty",
      zone: "Fashion",
      centroid: { x: 620, y: 1145 },
      color: "#E8E8E8"
    },

    // FOOD & BEVERAGE ZONE (Bottom Center) - 7 stores
    { 
      id: "starbucks", 
      shape: "polygon",
      points: "1100,1350 1300,1380 1280,1580 1080,1550",
      name: "Starbucks", 
      desc: "Coffee House",
      zone: "Food & Beverage",
      centroid: { x: 1190, y: 1465 },
      color: "#E8E8E8"
    },
    { 
      id: "mcdonalds", 
      shape: "polygon",
      points: "1400,1400 1650,1420 1630,1600 1380,1580",
      name: "McDonald's", 
      desc: "Fast Food",
      zone: "Food & Beverage",
      centroid: { x: 1515, y: 1500 },
      color: "#E8E8E8"
    },
    { 
      id: "subway", 
      shape: "polygon",
      points: "1750,1420 1950,1400 1970,1580 1770,1600",
      name: "Subway", 
      desc: "Sandwiches",
      zone: "Food & Beverage",
      centroid: { x: 1860, y: 1500 },
      color: "#E8E8E8"
    },
    { 
      id: "foodcourt", 
      shape: "polygon",
      points: "2050,1350 2500,1380 2480,1750 2030,1720",
      name: "Food Court", 
      desc: "Dining Area",
      zone: "Food & Beverage",
      centroid: { x: 2265, y: 1550 },
      color: "#E8E8E8"
    },
    { 
      id: "kfc", 
      shape: "polygon",
      points: "2580,1400 2780,1420 2760,1600 2560,1580",
      name: "KFC", 
      desc: "Fried Chicken",
      zone: "Food & Beverage",
      centroid: { x: 2670, y: 1500 },
      color: "#E8E8E8"
    },
    { 
      id: "pizzahut", 
      shape: "polygon",
      points: "2850,1420 3050,1400 3070,1580 2870,1600",
      name: "Pizza Hut", 
      desc: "Italian Dining",
      zone: "Food & Beverage",
      centroid: { x: 2960, y: 1500 },
      color: "#E8E8E8"
    },
    { 
      id: "dunkin", 
      shape: "polygon",
      points: "850,1350 1020,1370 1000,1520 830,1500",
      name: "Dunkin'", 
      desc: "Donuts & Coffee",
      zone: "Food & Beverage",
      centroid: { x: 925, y: 1435 },
      color: "#E8E8E8"
    },

    // ENTERTAINMENT ZONE (Center) - 5 stores
    { 
      id: "cinema", 
      shape: "polygon",
      points: "1500,700 2100,680 2120,1100 1520,1120",
      name: "Cinema", 
      desc: "Movie Theater - 12 Screens",
      zone: "Entertainment",
      centroid: { x: 1810, y: 900 },
      color: "#666666"
    },
    { 
      id: "arcade", 
      shape: "polygon",
      points: "2200,750 2500,720 2550,1000 2250,1030",
      name: "Game Zone", 
      desc: "Arcade & Gaming",
      zone: "Entertainment",
      centroid: { x: 2375, y: 875 },
      color: "#E8E8E8"
    },
    { 
      id: "bookstore", 
      shape: "polygon",
      points: "850,1050 1150,1080 1120,1280 820,1250",
      name: "Books & More", 
      desc: "Bookstore & Cafe",
      zone: "Entertainment",
      centroid: { x: 985, y: 1165 },
      color: "#E8E8E8"
    },
    { 
      id: "toysrus", 
      shape: "polygon",
      points: "2200,1050 2450,1070 2430,1280 2180,1260",
      name: "Toys R Us", 
      desc: "Toy Store",
      zone: "Entertainment",
      centroid: { x: 2315, y: 1165 },
      color: "#E8E8E8"
    },
    { 
      id: "musicstore", 
      shape: "polygon",
      points: "2580,750 2800,770 2780,950 2560,930",
      name: "Music World", 
      desc: "Instruments & Audio",
      zone: "Entertainment",
      centroid: { x: 2670, y: 850 },
      color: "#E8E8E8"
    },

    // ELECTRONICS & ACCESSORIES ZONE (Top Right) - 7 stores
    { 
      id: "apple", 
      shape: "polygon",
      points: "2700,300 3050,320 3030,650 2680,630",
      name: "Apple Store", 
      desc: "Premium Electronics",
      zone: "Electronics",
      centroid: { x: 2865, y: 475 },
      color: "#666666"
    },
    { 
      id: "samsung", 
      shape: "polygon",
      points: "3150,350 3450,380 3420,600 3120,570",
      name: "Samsung", 
      desc: "Electronics & Gadgets",
      zone: "Electronics",
      centroid: { x: 3285, y: 475 },
      color: "#E8E8E8"
    },
    { 
      id: "sephora", 
      shape: "polygon",
      points: "2650,750 2950,780 2920,1000 2620,970",
      name: "Sephora", 
      desc: "Beauty & Cosmetics",
      zone: "Accessories",
      centroid: { x: 2785, y: 875 },
      color: "#E8E8E8"
    },
    { 
      id: "pandora", 
      shape: "polygon",
      points: "3050,800 3300,820 3270,980 3020,960",
      name: "Pandora", 
      desc: "Jewelry & Accessories",
      zone: "Accessories",
      centroid: { x: 3160, y: 890 },
      color: "#E8E8E8"
    },
    { 
      id: "nike", 
      shape: "polygon",
      points: "1350,200 1600,220 1580,420 1330,400",
      name: "Nike", 
      desc: "Athletic Wear",
      zone: "Sports",
      centroid: { x: 1465, y: 310 },
      color: "#E8E8E8"
    },
    { 
      id: "adidas", 
      shape: "polygon",
      points: "1700,220 1950,240 1930,440 1680,420",
      name: "Adidas", 
      desc: "Sportswear",
      zone: "Sports",
      centroid: { x: 1815, y: 330 },
      color: "#E8E8E8"
    },
    { 
      id: "puma", 
      shape: "polygon",
      points: "2050,250 2280,270 2260,450 2030,430",
      name: "Puma", 
      desc: "Sports Brand",
      zone: "Sports",
      centroid: { x: 2155, y: 350 },
      color: "#E8E8E8"
    },

    // SERVICES ZONE - 5 facilities
    { 
      id: "wc1", 
      shape: "polygon",
      points: "1350,550 1500,560 1490,690 1340,680",
      name: "Restrooms", 
      desc: "Men & Women",
      zone: "Services",
      centroid: { x: 1420, y: 620 },
      color: "#666666"
    },
    { 
      id: "wc2", 
      shape: "polygon",
      points: "2600,1150 2750,1170 2730,1280 2580,1260",
      name: "Restrooms", 
      desc: "Family Facilities",
      zone: "Services",
      centroid: { x: 2665, y: 1215 },
      color: "#666666"
    },
    { 
      id: "elevator", 
      shape: "polygon",
      points: "1250,800 1380,810 1370,920 1240,910",
      name: "Elevators", 
      desc: "All Floors Access",
      zone: "Services",
      centroid: { x: 1310, y: 860 },
      color: "#666666"
    },
    { 
      id: "escalator", 
      shape: "polygon",
      points: "2200,1200 2400,1220 2380,1320 2180,1300",
      name: "Escalators", 
      desc: "Upper Floors",
      zone: "Services",
      centroid: { x: 2290, y: 1260 },
      color: "#666666"
    },
    { 
      id: "info", 
      shape: "polygon",
      points: "1600,950 1750,965 1735,1065 1585,1050",
      name: "Info Desk", 
      desc: "Customer Service",
      zone: "Services",
      centroid: { x: 1667, y: 1007 },
      color: "#666666"
    },
  ];

  const create3DPolygon = (pointsStr) => {
    const depth = 25;
    const points = pointsStr.split(' ').map(p => {
      const [x, y] = p.split(',').map(Number);
      return { x, y };
    });
    
    const topFace = pointsStr;
    const rightFaces = [];
    
    for (let i = 0; i < points.length; i++) {
      const curr = points[i];
      const next = points[(i + 1) % points.length];
      const rightFace = `M ${next.x} ${next.y} L ${next.x + depth} ${next.y - depth} L ${curr.x + depth} ${curr.y - depth} L ${curr.x} ${curr.y} Z`;
      rightFaces.push(rightFace);
    }
    
    return { topFace, rightFaces };
  };

  const handleStoreClick = (storeId) => {
    const store = stores.find(s => s.id === storeId);
    setSelectedStore(store);
  };

  const handleCloseModal = () => setSelectedStore(null);

  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY * -0.001;
    setScale(prev => Math.min(Math.max(prev + delta, 2), 8));
  };

  // 5% zoom increments
  const handleZoomOut = () => setScale(prev => Math.max(prev * 0.95, 2)); // Zoom IN by 5%
  const handleZoomIn = () => setScale(prev => Math.min(prev * 1.05, 8)); // Zoom OUT by 5%
  const handleReset = () => { 
    setScale(4.7); 
    setPosition({ x: 0, y: 0 }); 
  };

  const handleMouseDown = (e) => {
    if (e.target === svgRef.current || e.target.classList.contains('floor-bg') || e.target.classList.contains('walkway')) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };
  
  const handleMouseMove = (e) => { 
    if (isDragging) setPosition({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };
  
  const handleMouseUp = () => setIsDragging(false);

  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    setIsDragging(true);
    setDragStart({ x: touch.clientX - position.x, y: touch.clientY - position.y });
  };
  
  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    setPosition({ x: touch.clientX - dragStart.x, y: touch.clientY - dragStart.y });
  };
  
  const handleTouchEnd = () => setIsDragging(false);

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
      return () => container.removeEventListener('wheel', handleWheel);
    }
  }, []);

  const getDarkerShade = (hexColor) => {
    if (hexColor === "#666666") return "#4D4D4D";
    return "#CACACA";
  };

  const getEvenDarkerShade = (hexColor) => {
    if (hexColor === "#666666") return "#3A3A3A";
    return "#B8B8B8";
  };

  return (
    <div
      ref={containerRef}
      className={`w-full h-screen relative overflow-hidden select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
      style={{ background: '#DED9C3' }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      {/* Zoom Controls */}
      <div className="fixed top-5 right-5 flex gap-2 z-50">
        <button onClick={handleZoomIn} className="bg-white px-4 py-2 rounded shadow hover:bg-gray-50 font-semibold">+</button>
        <button onClick={handleZoomOut} className="bg-white px-4 py-2 rounded shadow hover:bg-gray-50 font-semibold">−</button>
        <button onClick={handleReset} className="bg-white px-4 py-2 rounded shadow hover:bg-gray-50 font-semibold">⟲</button>
      </div>

      {/* Zoom indicator */}
      <div className="fixed bottom-5 left-5 bg-white px-3 py-1 rounded shadow z-50 text-sm font-medium">
        Zoom: {Math.round(scale * 10)}%
      </div>

      {/* Zone Legend */}
      {/* <div className="fixed top-5 left-5 bg-white px-4 py-3 rounded shadow z-50 text-xs max-w-xs">
        <h3 className="font-bold mb-2 text-sm">Mall Directory - 33 Stores</h3>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-400"></div>
            <span>Fashion Zone (9)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-400"></div>
            <span>Food & Beverage (7)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-purple-400"></div>
            <span>Entertainment (5)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-orange-400"></div>
            <span>Electronics & Sports (7)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-600"></div>
            <span>Services (5)</span>
          </div>
        </div>
      </div> */}

      {/* SVG Map */}
      <div className="w-full h-full flex justify-center items-center">
        <div style={{
          transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
          transformOrigin: 'center center',
          transition: isDragging ? 'none' : 'transform 0.1s ease',
        }}>
          <svg
            ref={svgRef}
            viewBox="0 0 3700 2000"
            className="w-full h-auto"
            style={{ fontFamily: "'Inter', Arial, sans-serif" }}
          >
            <defs>
              <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="8"/>
                <feOffset dx="5" dy="7" result="offsetblur"/>
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.35"/>
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Floor background */}
            <rect className="floor-bg" x="0" y="0" width="3700" height="2000" fill="#DED9C3" />
            
            {/* Curved walkways system */}
            <g className="walkway">
              {/* Main curved horizontal corridor */}
              <path 
                d="M 100 600 Q 600 550 1200 650 Q 1800 750 2400 700 Q 3000 650 3600 700 L 3600 850 Q 3000 800 2400 850 Q 1800 900 1200 800 Q 600 700 100 750 Z"
                fill="#D4CFBA" 
                opacity="0.8"
              />
              
              {/* Left wing curved path */}
              <path 
                d="M 400 200 Q 450 400 500 650 T 450 1100 L 300 1100 Q 350 850 300 650 T 250 200 Z"
                fill="#D4CFBA" 
                opacity="0.8"
              />
              
              {/* Right wing curved path */}
              <path 
                d="M 2800 200 Q 2850 450 2900 700 T 2850 1050 L 2700 1050 Q 2750 800 2700 700 T 2650 200 Z"
                fill="#D4CFBA" 
                opacity="0.8"
              />
              
              {/* Bottom food court connector - curved */}
              <path 
                d="M 1000 1200 Q 1400 1250 1800 1350 Q 2200 1450 2600 1400 T 3200 1450 L 3250 1600 Q 2650 1550 2200 1600 Q 1800 1500 1400 1400 Q 1000 1350 800 1400 L 750 1250 Z"
                fill="#D4CFBA" 
                opacity="0.7"
              />
              
              {/* Central atrium - circular open space */}
              <ellipse cx="1600" cy="900" rx="280" ry="280" fill="#C8C3AD" opacity="0.5" />
              <ellipse cx="1600" cy="900" rx="220" ry="220" fill="#DED9C3" opacity="0.6" />
              
              {/* Branch to entertainment zone */}
              <path 
                d="M 1400 750 Q 1600 780 1800 820 L 1850 950 L 1700 920 Q 1500 880 1350 850 Z"
                fill="#D4CFBA" 
                opacity="0.7"
              />
              
              {/* Branch to electronics zone */}
              <path 
                d="M 2400 650 Q 2600 600 2800 550 L 2850 700 L 2650 750 Q 2450 800 2350 800 Z"
                fill="#D4CFBA" 
                opacity="0.7"
              />
              
              {/* Upper connector */}
              <path 
                d="M 1200 400 Q 1600 350 2000 380 L 2050 530 L 1650 500 Q 1250 530 1150 550 Z"
                fill="#D4CFBA" 
                opacity="0.7"
              />
              
              {/* Small connecting paths */}
              <ellipse cx="1200" cy="750" rx="100" ry="80" fill="#D4CFBA" opacity="0.6" />
              <ellipse cx="2400" cy="850" rx="100" ry="80" fill="#D4CFBA" opacity="0.6" />
              <ellipse cx="800" cy="1100" rx="80" ry="70" fill="#D4CFBA" opacity="0.6" />
            </g>

            {stores.map(store => {
              const { topFace, rightFaces } = create3DPolygon(store.points);
              const isHovered = hoveredStore === store.id;
              const topColor = isHovered ? (store.color === "#666666" ? "#777777" : "#F0F0F0") : store.color;
              const rightColor = getDarkerShade(store.color);
              const frontColor = getEvenDarkerShade(store.color);
              
              return (
                <g
                  key={store.id}
                  className="store-group"
                  onMouseEnter={() => setHoveredStore(store.id)}
                  onMouseLeave={() => setHoveredStore(null)}
                  onClick={() => handleStoreClick(store.id)}
                  style={{ cursor: 'pointer' }}
                  filter="url(#shadow)"
                >
                  {/* Side faces for 3D depth */}
                  {rightFaces.map((face, idx) => (
                    <path
                      key={`side-${idx}`}
                      d={face}
                      fill={idx % 2 === 0 ? rightColor : frontColor}
                      stroke={store.color === "#666666" ? "#2A2A2A" : "#A0A0A0"}
                      strokeWidth="0.5"
                    />
                  ))}
                  
                  {/* Top face - main surface */}
                  <polygon
                    points={topFace}
                    fill={topColor}
                    stroke={isHovered ? (store.color === "#666666" ? "#888888" : "#CCCCCC") : (store.color === "#666666" ? "#555555" : "#D0D0D0")}
                    strokeWidth={isHovered ? '2.5' : '1.5'}
                  />
                  
                  {/* Text labels */}
                  <text 
                    x={store.centroid.x} 
                    y={store.centroid.y - 10} 
                    textAnchor="middle" 
                    fill={store.color === "#666666" ? "#FFFFFF" : "#2C3E50"}
                    fontSize="20" 
                    fontWeight="700"
                    style={{ pointerEvents: 'none' }}
                  >
                    {store.name}
                  </text>
                  <text 
                    x={store.centroid.x} 
                    y={store.centroid.y + 15} 
                    textAnchor="middle" 
                    fill={store.color === "#666666" ? "#DDDDDD" : "#7F8C9A"}
                    fontSize="14" 
                    fontWeight="500"
                    style={{ pointerEvents: 'none' }}
                  >
                    {store.desc}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <Modal store={selectedStore} onClose={handleCloseModal} />
    </div>
  );
}

export default Mall_Map;

