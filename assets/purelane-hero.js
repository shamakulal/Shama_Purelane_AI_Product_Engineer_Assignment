document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  const heroProd = document.querySelector('#heroProd');
  const stage = document.querySelector('#hstage');

  if (!hero || !heroProd || !stage) return;

  const slides = Array.from(stage.querySelectorAll('.hslide'));
  const dots = Array.from(document.querySelectorAll('#hdots button'));

  if (!slides.length) return;

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  let current = 0;
  let timer = null;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle('on', i === current);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('on', i === current);
    });
  }

  function startAutoPlay() {
    if (reduceMotion || timer || slides.length <= 1) return;

    timer = setInterval(() => {
      showSlide(current + 1);
    }, 3800);
  }

  function stopAutoPlay() {
    if (!timer) return;

    clearInterval(timer);
    timer = null;
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      stopAutoPlay();
      showSlide(index);
      startAutoPlay();
    });
  });

  stage.addEventListener('mouseenter', stopAutoPlay);
  stage.addEventListener('mouseleave', startAutoPlay);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            startAutoPlay();
          } else {
            stopAutoPlay();
          }
        });
      },
      {
        threshold: 0.2
      }
    );

    observer.observe(stage);
  } else {
    startAutoPlay();
  }

  /*
   * Subtle desktop mouse movement
   */
  if (
    !reduceMotion &&
    window.matchMedia('(min-width: 1024px)').matches
  ) {
    let mouseX = 0;
    let mouseY = 0;

    hero.addEventListener('mousemove', event => {
      mouseX =
        (event.clientX / window.innerWidth - 0.5) * 2;

      mouseY =
        (event.clientY / window.innerHeight - 0.5) * 2;

      heroProd.style.setProperty(
        '--hero-mx',
        `${(mouseX * -8).toFixed(2)}px`
      );

      heroProd.style.setProperty(
        '--hero-my',
        `${(mouseY * -5).toFixed(2)}px`
      );
    });
  }

  showSlide(0);
  startAutoPlay();
});