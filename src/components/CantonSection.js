import React, { useEffect, useRef, useState } from 'react';

const CantonSection = () => {
  const cantons = [
    { img: 'section/1.png', name: 'Zurich' },
    { img: 'section/2.png', name: 'Fribourg' },
    { img: 'section/3.png', name: 'Berne' },
    { img: 'section/4.png', name: 'Valais' },
    { img: 'section/5.png', name: 'Genève' },
    { img: 'section/6.png', name: 'Vaud' }
  ];

  // duplicate for seamless loop
  const duplicatedCantons = [...cantons, ...cantons];
  const [offset, setOffset] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset(prev => {
        const newOffset = prev + 1; // 1px per tick
        const containerWidth = containerRef.current.scrollWidth / 2;
        return newOffset >= containerWidth ? 0 : newOffset;
      });
    }, 10); // speed control

    return () => clearInterval(interval);
  }, []);

  return (
    <section style={{ padding: '60px 0', textAlign: 'center', width: '100vw' }}>
      <h2 style={{ marginBottom: '30px' }}>
        Explorer les opportunités par canton
      </h2>
      <div
        style={{
          width: '100%',
          overflow: 'hidden'
        }}
      >
        <div
          ref={containerRef}
          style={{
            display: 'flex',
            gap: '20px',
            transform: `translateX(-${offset}px)`,
            transition: 'none' // smooth continuous scroll
          }}
        >
          {duplicatedCantons.map((canton, index) => (
            <div
              key={index}
              style={{
                width: '200px',
                height: '220px',
                flexShrink: 0,
                background: '#fff',
                borderRadius: '8px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '20px'
              }}
            >
              <img
                src={canton.img}
                alt={`Canton ${canton.name}`}
                style={{
                  width: '100px',
                  height: '120px',
                  objectFit: 'contain'
                }}
              />
              <p
                style={{
                  margin: '2px 0 0 0',
                  fontWeight: '600',
                  color: '#2a2a2a'
                }}
              >
                {canton.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CantonSection;
