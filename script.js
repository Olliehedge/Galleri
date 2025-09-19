

function handleScrollZoom() {
  const containers = document.querySelectorAll('.image-container');

  containers.forEach(container => {
    const img = container.querySelector('img');
    const rect = container.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    const visibleRatio = Math.min(Math.max((windowHeight - rect.top) / windowHeight, 0), 1);

    const scale = 1 + visibleRatio * 0.06;

    img.style.transform = `scale(${scale})`;
  });
}

window.addEventListener('scroll', handleScrollZoom);


window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const parallaxSpeed = -0.02;

  const parallaxOffset = scrollY * parallaxSpeed;

  document.body.style.setProperty('--scrollTransform', `translateY(${parallaxOffset}px)`);
});