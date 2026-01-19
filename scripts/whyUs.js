(function() {
  const items = [
    {
      text: `
Excellence: We strive for excellence in all aspects of our services, delivering high-quality solutions tailored to our clients' needs.
Integrity: We conduct our business with honesty, transparency, and ethical behavior, fostering trust and credibility with our clients and partners.
Innovation: We embrace innovation and creativity, constantly seeking new and effective ways to add value and drive growth for our clients.
Collaboration: We believe in the power of collaboration and teamwork, working closely with our clients to achieve shared goals and foster long-term relationships.
Continuous Improvement: We are committed to continuous learning and improvement, adapting to changes in the business landscape to ensure our clients' success.
      `.trim(),
      images: [
        'assets/values.png',
        'assets/mission.png',
        'assets/vision.png'
      ]
    },
    {
      text: 'To be the trusted partner of choice for organizations worldwide, renowned for our commitment to excellence, integrity, and transformative impact on business performance and workforce development. We aspire to be a catalyst for positive change, driving innovation and growth in every organization we serve.',
      images: [
        'assets/mission.png',
        'assets/values.png',
        'assets/vision.png'
      ]
    },
    {
      text: 'To empower organizations to achieve sustainable growth and success by providing expert guidance and innovative solutions in financial management and learning and development.',
      images: [
        'assets/vision.png',
        'assets/mission.png',
        'assets/values.png'
      ]
    }
  ];

  const section = document.querySelector('.features-section');
  const circles = section.querySelectorAll('.circle');
  const labels  = section.querySelectorAll('.labels span');
  const content = section.querySelector('.feature-content');

  let idx = 0;

  function renderImages(images) {
    return images.map((src, i) =>
      `<img src="${src}" alt="slide-image" style="transition-delay: ${i * 0.1}s">`
    ).join('');
  }

  function setActive(n) {
    circles.forEach(c => c.classList.toggle('active', +c.dataset.index === n));
    labels .forEach(l => l.classList.toggle('active', +l.dataset.index === n));
  }

  function updateDisplay(newIdx) {
    if (newIdx < 0 || newIdx >= items.length || newIdx === idx) return;

    const { text, images } = items[newIdx];
    const currentStack = content.querySelector('.image-stack');
    const currentText  = content.querySelector('p');

    // 1) animate out
    currentStack.classList.add('flip');
    currentText.classList.add('fade-out');

    setTimeout(() => {
      idx = newIdx;

      // 2) replace content with new flip + text fade-in
      content.innerHTML = `
        <div class="image-stack flip">
          ${renderImages(images)}
        </div>
        <p class="fade-in">${text}</p>
      `;
      setActive(idx);

      // 3) reset the flip
      setTimeout(() => {
        content.querySelector('.image-stack').classList.remove('flip');
      }, 50);

      // remove fade-in class after animation so it can run again
      const newText = content.querySelector('p');
      newText.addEventListener('animationend', () => {
        newText.classList.remove('fade-in');
      }, { once: true });

    }, 600);
  }

  // click handlers
  circles.forEach(c => {
    c.addEventListener('click', () => updateDisplay(+c.dataset.index));
  });
  labels.forEach(l => {
    l.addEventListener('click', () => updateDisplay(+l.dataset.index));
  });

  // auto-cycle every 6 seconds
  setInterval(() => {
    updateDisplay((idx + 1) % items.length);
  }, 6000);

  // initial render
  (function init() {
    const { text, images } = items[0];
    content.innerHTML = `
      <div class="image-stack">
        ${renderImages(images)}
      </div>
      <p>${text}</p>
    `;
    setActive(0);
  })();
})();