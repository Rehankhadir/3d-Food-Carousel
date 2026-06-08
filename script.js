  const IMAGES = [
      {
        src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80',
        bg: '#D94F36',
        panel: '#F26B4F',
        title: 'WOOD-FIRED PIZZA',
        desc: 'Charred crust, melted cheese, basil, and a tomato base with just the right bright bite.',
      },
      {
        src: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
        bg: '#C2862B',
        panel: '#E0A342',
        title: 'CRISPY BURGER',
        desc: 'A stacked classic with a juicy patty, toasted bun, fresh greens, and a golden finish.',
      },
      {
        src: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=80',
        bg: '#3F9A6B',
        panel: '#64BE88',
        title: 'GARDEN PASTA',
        desc: 'Silky pasta tossed with herbs, vegetables, and a fresh sauce made for slow bites.',
      },
      {
        src: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80',
        bg: '#D9789B',
        panel: '#F29AB7',
        title: 'SWEET DESSERT',
        desc: 'Soft, glossy, and playful. A dessert plate built for the last bite of the evening.',
      },
      {
        src: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80',
        bg: '#8E6AD8',
        panel: '#B99BF3',
        title: 'BERRY ICE CREAM',
        desc: 'Cool scoops with creamy berry notes, soft color, and a sweet finish made for sunny cravings.',
      },
      {
        src: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=900&q=80',
        bg: '#52A7D8',
        panel: '#88D2F0',
        title: 'CLASSIC GELATO',
        desc: 'Smooth, chilled, and rich with playful scoops that bring a bright pop to the menu.',
      },
    ];

    IMAGES.forEach(d => { const img = new Image(); img.src = d.src; });

    const grainSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='200' height='200' filter='url(#n)' opacity='0.08'/></svg>`;
    document.getElementById('grain').style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(grainSvg)}")`;

    let activeIndex = 0;
    let isAnimating = false;
    let isMobile = window.innerWidth < 640;
    let touchStartX = 0;
    let touchStartY = 0;

    window.addEventListener('resize', () => { isMobile = window.innerWidth < 640; applyRoles(); });

    const carousel = document.getElementById('carousel');
    const items = IMAGES.map((d, i) => {
      const el = document.createElement('div');
      el.className = 'carousel-item';
      el.style.setProperty('--item-bg', d.panel);
      el.style.setProperty('--item-shadow', d.bg);
      const img = document.createElement('img');
      img.src = d.src;
      img.draggable = false;
      img.alt = d.title;
      el.appendChild(img);
      carousel.appendChild(el);
      return el;
    });

    function getRoles() {
      const totalItems = IMAGES.length;
      return {
        center: activeIndex,
        left: (activeIndex + totalItems - 1) % totalItems,
        right: (activeIndex + 1) % totalItems,
        back: (activeIndex + 2) % totalItems,
      };
    }

    function applyRoles() {
      const { center, left, right, back } = getRoles();
      items.forEach((el, i) => {
        el.style.setProperty('--carousel-duration', isMobile ? '780ms' : '650ms');

        let style = {};
        if (i === center) {
          style = {
            transform: `translate3d(-50%, ${isMobile ? '0.75rem' : '0'}, 0) scale(${isMobile ? 1.08 : 1.38})`,
            filter: 'none',
            opacity: '1',
            zIndex: '20',
            left: '50%',
            height: isMobile ? '40%' : '50%',
            bottom: isMobile ? '30%' : '23%',
          };
        } else if (i === left) {
          style = {
            transform: `translate3d(-50%, ${isMobile ? '0.25rem' : '0'}, 0) scale(${isMobile ? 0.96 : 1})`,
            filter: 'blur(2px)',
            opacity: '0.85',
            zIndex: '10',
            left: isMobile ? '20%' : '30%',
            height: isMobile ? '15%' : '20%',
            bottom: isMobile ? '32%' : '12%',
          };
        } else if (i === right) {
          style = {
            transform: `translate3d(-50%, ${isMobile ? '0.25rem' : '0'}, 0) scale(${isMobile ? 0.96 : 1})`,
            filter: 'blur(2px)',
            opacity: '0.85',
            zIndex: '10',
            left: isMobile ? '80%' : '70%',
            height: isMobile ? '15%' : '20%',
            bottom: isMobile ? '32%' : '12%',
          };
        } else if (i === back) {
          style = {
            transform: `translate3d(-50%, ${isMobile ? '-0.4rem' : '0'}, 0) scale(${isMobile ? 0.88 : 1})`,
            filter: 'blur(4px)',
            opacity: '0.72',
            zIndex: '5',
            left: '50%',
            height: isMobile ? '11%' : '18%',
            bottom: isMobile ? '32%' : '12%',
          };
        } else {
          style = {
            transform: 'translate3d(-50%, -1rem, 0) scale(0.76)',
            filter: 'blur(5px)',
            opacity: '0',
            zIndex: '1',
            left: '50%',
            height: isMobile ? '9%' : '16%',
            bottom: isMobile ? '34%' : '12%',
          };
        }
        Object.assign(el.style, style);
      });

      document.getElementById('app').style.backgroundColor = IMAGES[activeIndex].bg;
      document.getElementById('product-title').textContent = IMAGES[activeIndex].title;
      document.getElementById('product-desc').textContent = IMAGES[activeIndex].desc;
    }

    function navigate(dir) {
      if (isAnimating) return;
      isAnimating = true;
      if (dir === 'next') {
        activeIndex = (activeIndex + 1) % IMAGES.length;
      } else {
        activeIndex = (activeIndex + IMAGES.length - 1) % IMAGES.length;
      }
      applyRoles();
      setTimeout(() => { isAnimating = false; }, isMobile ? 780 : 650);
    }

    document.getElementById('btn-prev').addEventListener('click', () => navigate('prev'));
    document.getElementById('btn-next').addEventListener('click', () => navigate('next'));

    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') navigate('prev');
      if (e.key === 'ArrowRight') navigate('next');
    });

    carousel.addEventListener('touchstart', e => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    carousel.addEventListener('touchend', e => {
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const diffX = touchEndX - touchStartX;
      const diffY = touchEndY - touchStartY;

      if (Math.abs(diffX) < 44 || Math.abs(diffX) < Math.abs(diffY)) return;
      navigate(diffX < 0 ? 'next' : 'prev');
    }, { passive: true });

    applyRoles();
