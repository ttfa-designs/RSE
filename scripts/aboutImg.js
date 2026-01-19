  // Function to observe when image enters the viewport
  const aboutImage = document.querySelector('.about-img');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          observer.unobserve(entry.target); // Animate only once
        }
      });
    },
    {
      threshold: 0.5,
    }
  );

  if (aboutImage) {
    observer.observe(aboutImage);
  }