/**
 * FORMA — Premium Specialty Coffee Shop
 * main.js: App Initialization, Preloader Orchestration & Life Cycle
 */

document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.querySelector('.preloader');
  const progressBar = document.querySelector('.preloader-bar');
  const statusText = document.querySelector('.preloader-status');

  let progress = 15;
  const statuses = [
    'Sourcing single-origin lots...',
    'Warming ceramic surfaces...',
    'Calibrating 9-bar extraction...',
    'Pouring golden crema...'
  ];

  const updateProgress = (val, text) => {
    if (progressBar) progressBar.style.width = `${val}%`;
    if (statusText && text) statusText.textContent = text;
  };

  const progressInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 20) + 12;
    const statusIdx = Math.min(statuses.length - 1, Math.floor(progress / 28));
    
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressInterval);
      updateProgress(100, 'Welcome to FORMA');

      setTimeout(() => {
        // Hide preloader
        if (preloader) preloader.classList.add('loaded');

        // Initialize 3D Pinned Stage (Sablemoor Experience)
        try {
          if (window.Forma3DHero) {
            window.hero3D = new window.Forma3DHero('gl');
          }
        } catch (err) {
          console.warn('Three.js hero initialization warning:', err);
        }

        // Initialize GSAP Animations
        try {
          if (window.FormaAnimations) {
            window.formaAnimations = new window.FormaAnimations();
          }
        } catch (err) {
          console.warn('GSAP animations initialization warning:', err);
        }

        // Initialize UI Interactions
        try {
          if (window.FormaInteractions) {
            window.formaInteractions = new window.FormaInteractions();
          }
        } catch (err) {
          console.warn('Interactions initialization warning:', err);
        }
      }, 400);
    } else {
      updateProgress(progress, statuses[statusIdx]);
    }
  }, 100);
});
