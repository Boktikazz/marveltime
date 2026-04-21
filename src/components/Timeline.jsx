import { useRef, useState } from 'react';
import './Timeline.css';

const timelineData = [
  {
    id: '01',
    year: '1943',
    title: 'Captain America: The First Avenger',
    image: '/marvel1.png'
  },
  {
    id: '02',
    year: '1995',
    title: 'Captain Marvel',
    image: '/marvel2.png'
  },
  {
    id: '03',
    year: '2010',
    title: 'Iron Man',
    image: '/marvel3.png'
  },
  {
    id: '04',
    year: '2011',
    title: 'The Incredible Hulk',
    image: '/marvel4.png'
    
  },
  {
    id: '05',
    year: '2011',
    title: 'Iron Man 2',
    image: '/marvel5.png'
  },
  {
    id: '06',
    year: '2011',
    title: 'Thor',
    image: '/marvel6.png'
  },
  {
    id: '07',
    year: '2012',
    title: 'The Avengers',
    image: '/marvel7.png'
  },
  {
    id: '08',
    year: '2012',
    title: 'Iron Man 3',
    image: '/marvel8.png'
  },
  {
    id: '09',
    year: '2013',
    title: 'Thor: The Dark World',
    image: '/marvel9.png'
  },
  {
    id: '10',
    year: '2014',
    title: 'Captain America: The Winter Soldier',
    image: '/marvel10.png'
  },
  {
    id: '11',
    year: '2014',
    title: 'Guardians of the Galaxy',
    image: '/marvel11.png'
  },
  {
    id: '12',
    year: '2014',
    title: 'Guardians of the Galaxy Vol. 2',
    image: '/marvel12.png'
  },
  {
    id: '13',
    year: '2015',
    title: 'Avengers: Age of Ultron',
    image: '/marvel13.png'
  },
  {
    id: '14',
    year: '2015',
    title: 'Ant-Man',
    image: '/marvel14.png'
  },
  {
    id: '15',
    year: '2016',
    title: 'Captain America: Civil War',
    image: '/marvel15.png'
  },
  {
    id: '16',
    year: '2016',
    title: 'Doctor Strange',
    image: '/marvel16.png'
  },
  {
    id: '17',
    year: '2016',
    title: 'Black Widow',
    image: '/marvel17.png'
  },
  {
    id: '18',
    year: '2016',
    title: 'Black Panther',
    image: '/marvel18.png'
  },
  {
    id: '19',
    year: '2016',
    title: 'Spider-Man: Homecoming',
    image: '/marvel19.png'
  },
  {
    id: '20',
    year: '2018',
    title: 'Ant-Man and the Wasp',
    image: '/marvel20.png'
  },
  {
    id: '21',
    year: '2017',
    title: 'Thor: Ragnarok',
    image: '/marvel21.png'
  },
  {
    id: '22',
    year: '2018',
    title: 'Avengers: Infinity War',
    image: '/marvel22.png'
  },
  {
    id: '23',
    year: '2023',
    title: 'Avengers: Endgame',
    image: '/marvel23.png'
  },
  {
    id: '24',
    year: '2024',
    title: 'Shang-Chi and the Legend of the Ten Rings',
    image: '/marvel24.png'
  },
  {
    id: '25',
    year: '2024',
    title: 'Eternals',
    image: '/marvel25.png'
  },
  {
    id: '26',
    year: '2024',
    title: 'Spider-Man: Far From Home',
    image: '/marvel26.png'
  },
  {
    id: '27',
    year: '2024',
    title: 'Spider-Man: No Way Home',
    image: '/marvel27.png'
  },
  {
    id: '28',
    year: '2025',
    title: 'Doctor Strange in the Multiverse of Madness',
    image: '/marvel28.png'
  },
  {
    id: '29',
    year: '2026',
    title: 'Ant-Man and the Wasp: Quantumania',
    image: '/marvel29.png'
  },
  {
    id: '30',
    year: '2025',
    title: 'Thor: Love and Thunder',
    image: '/marvel30.png'
  },
  {
    id: '31',
    year: '2025',
    title: 'Black Panther: Wakanda Forever',
    image: '/marvel31.png'
  },
  {
    id: '32',
    year: '2025',
    title: 'Guardians of the Galaxy: Holiday Special',
    image: '/marvel32.png'
  },
  {
    id: '33',
    year: '2026',
    title: 'Guardians of the Galaxy Vol. 3',
    image: '/marvel33.png'
  },
  {
    id: '34',
    year: '2026',
    title: 'The Marvels',
    image: '/marvel34.png'
  }
];

export default function Timeline() {
  const scrollContainerRef = useRef(null);
  const dragRef = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0
  });

  const [isDragging, setIsDragging] = useState(false);

  const scrollByAmount = (direction) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    container.scrollBy({
      left: direction === 'left' ? -520 : 520,
      behavior: 'smooth'
    });
  };

  const handleMouseDown = (event) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    dragRef.current = {
      isDown: true,
      startX: event.pageX,
      scrollLeft: container.scrollLeft
    };

    setIsDragging(true);
  };

  const handleMouseMove = (event) => {
    const container = scrollContainerRef.current;
    if (!container || !dragRef.current.isDown) return;

    event.preventDefault();
    const distance = event.pageX - dragRef.current.startX;
    container.scrollLeft = dragRef.current.scrollLeft - distance * 1.15;
  };

  const stopDragging = () => {
    dragRef.current.isDown = false;
    setIsDragging(false);
  };

  const handleWheel = (event) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      container.scrollLeft += event.deltaY;
    }
  };

  return (
    <section
      className="timeline-page"
      style={{ backgroundImage: "url('/marvel-background.png')" }}
    >
      <div className="timeline-overlay" />

      <div className="timeline-top">
        <div className="timeline-heading">
          <p className="timeline-kicker">Marvel Cinematic Universe</p>
          <h1 className="timeline-title">Marvel Timeline</h1>
          <p className="timeline-text">
            Fogd meg és húzd oldalra az idővonalat. A kártyák felváltva fent és lent jelennek meg.
          </p>
        </div>

        <div className="timeline-actions">
          <button type="button" className="timeline-button" onClick={() => scrollByAmount('left')}>
            ←
          </button>
          <button type="button" className="timeline-button" onClick={() => scrollByAmount('right')}>
            →
          </button>
        </div>
      </div>

      <div className="timeline-drag-note">Kattints rá és húzd jobbra-balra</div>

      <div
        ref={scrollContainerRef}
        className={`timeline-scroll ${isDragging ? 'dragging' : ''}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        onWheel={handleWheel}
      >
        <div className="timeline-track">
          <div className="timeline-line" />

          {timelineData.map((item, index) => {
            const position = index % 2 === 0 ? 'top' : 'bottom';

            return (
              <article key={item.id} className={`timeline-item ${position}`}>
                <div className="timeline-node" />

                <div className="timeline-card">
                  <div className="timeline-image-box">
                    <img src={item.image} alt={item.title} draggable="false" />
                    <span className="timeline-year">{item.year}</span>
                  </div>

                  <div className="timeline-card-body">
                    <span className="timeline-index">{item.id}</span>
                    <h3>{item.title}</h3>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}