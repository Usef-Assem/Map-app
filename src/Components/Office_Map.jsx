import React, { useEffect, useRef, useState } from 'react';
import Modal from './Modal';

function Office_Map() {
  const [hoveredRoom, setHoveredRoom] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const svgRef = useRef(null);

  const rooms = [
    { id: "reception", x: 80, y: 80, w: 280, h: 220, name: "Reception", desc: "Welcome Desk" },
    { id: "conference", x: 380, y: 80, w: 400, h: 280, name: "Conference Room", desc: "12–18 seats" },
    { id: "meeting1", x: 800, y: 80, w: 180, h: 160, name: "Meeting 1", desc: "4-6 seats" },
    { id: "meeting2", x: 1000, y: 80, w: 180, h: 160, name: "Meeting 2", desc: "4-6 seats" },
    { id: "lobby", x: 1220, y: 80, w: 300, h: 240, name: "Lobby", desc: "Waiting area" },
    { id: "server", x: 1540, y: 80, w: 140, h: 160, name: "Server Room", desc: "IT Room" },
    { id: "rest", x: 1700, y: 80, w: 140, h: 160, name: "Restrooms", desc: "Restrooms" },
    { id: "cafeteria", x: 80, y: 400, w: 400, h: 460, name: "Cafeteria", desc: "Coffee & Seating" },
    { id: "kitchen", x: 500, y: 400, w: 140, h: 200, name: "Kitchen", desc: "Staff Kitchen" },
    { id: "lounge", x: 660, y: 400, w: 220, h: 200, name: "Lounge", desc: "Break Area" },
    { id: "officeA", x: 500, y: 620, w: 180, h: 140, name: "Office A", desc: "Private Office" },
    { id: "officeB", x: 700, y: 620, w: 180, h: 140, name: "Office B", desc: "Private Office" },
    { id: "officeC", x: 500, y: 780, w: 180, h: 140, name: "Office C", desc: "Private Office" },
    { id: "officeD", x: 700, y: 780, w: 180, h: 140, name: "Office D", desc: "Private Office" },
    { id: "team", x: 900, y: 400, w: 480, h: 520, name: "Team Area", desc: "Open Workspace" },
    { id: "storage", x: 1400, y: 400, w: 140, h: 160, name: "Storage", desc: "Storage Area" },
    { id: "elevator", x: 1560, y: 400, w: 140, h: 160, name: "Elevator", desc: "Elevator" },
    { id: "stairs", x: 1720, y: 400, w: 140, h: 160, name: "Stairs", desc: "Staircase" },
  ];

  const handleRoomClick = (roomId) => {
    const room = rooms.find(r => r.id === roomId);
    setSelectedRoom(room);
  };

  const handleCloseModal = () => setSelectedRoom(null);

  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY * -0.001;
    setScale(prev => Math.min(Math.max(prev + delta, 0.5), 3));
  };

  const handleZoomIn = () => setScale(prev => Math.min(prev + 0.2, 3));
  const handleZoomOut = () => setScale(prev => Math.max(prev - 0.2, 0.5));
  const handleReset = () => { 
    setScale(1); 
    setPosition({ x: 0, y: 0 }); 
  };

  // Mouse dragging
  const handleMouseDown = (e) => {
    if (e.target === svgRef.current || e.target.classList.contains('floor-bg') || e.target.classList.contains('wall') || e.target.classList.contains('corridor')) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };
  const handleMouseMove = (e) => { 
    if (isDragging) setPosition({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };
  const handleMouseUp = () => setIsDragging(false);

  // Touch dragging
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

  return (
    <div
      ref={containerRef}
      className={`w-full h-screen bg-gray-100 relative overflow-hidden select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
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
        <button onClick={handleZoomIn} className="bg-white px-4 py-2 rounded shadow">+</button>
        <button onClick={handleZoomOut} className="bg-white px-4 py-2 rounded shadow">−</button>
        <button onClick={handleReset} className="bg-white px-4 py-2 rounded shadow">⟲</button>
      </div>

      {/* Zoom indicator */}
      <div className="fixed bottom-5 left-5 bg-white px-3 py-1 rounded shadow z-50 text-sm">
        Zoom: {Math.round(scale * 100)}%
      </div>

      {/* SVG Map */}
      <div className="w-full h-full flex justify-center items-center">
        <div style={{
          transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
          transformOrigin: 'center center',
          transition: isDragging ? 'none' : 'transform 0.1s ease',
        }}>
          <svg
            ref={svgRef}
            viewBox="0 0 2000 1000"
            className="w-[800px] lg:w-[1500px] h-auto "
            style={{ fontFamily: "'Inter', Arial, sans-serif" }}
          >
            <rect className="floor-bg" x="0" y="0" width="2000" height="1000" fill="#F6F7F9" />
            <rect className="wall" x="40" y="40" width="1920" height="920" rx="12" ry="12" fill="#E6E9EE" stroke="#d9dfe8" strokeWidth="2" />
            <path className="corridor" d="M160 120 L1840 120 L1840 200 L1200 200 L1200 360 L1840 360 L1840 880 L160 880 L160 360 L800 360 L800 200 L160 200 Z" fill="#F0F4F6" opacity="0.95" />

            {rooms.map(room => (
              <g
                key={room.id}
                className="room-group"
                onMouseEnter={() => setHoveredRoom(room.id)}
                onMouseLeave={() => setHoveredRoom(null)}
                onClick={() => handleRoomClick(room.id)}
              >
                <rect
                  x={room.x} y={room.y} width={room.w} height={room.h} rx="8" ry="8"
                  fill={hoveredRoom === room.id ? '#E8F4F4' : '#FFFFFF'}
                  stroke="#e1e6ee" strokeWidth="1.5"
                />
                <text x={room.x + room.w / 2} y={room.y + room.h / 2 - 5} textAnchor="middle" fill="#233142" fontSize="14" fontWeight="600">{room.name}</text>
                <text x={room.x + room.w / 2} y={room.y + room.h / 2 + 15} textAnchor="middle" fill="#98A0AA" fontSize="12" fontWeight="500">{room.desc}</text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      <Modal room={selectedRoom} onClose={handleCloseModal} />
    </div>
  );
}

export default Office_Map;
