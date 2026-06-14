/* =====================================================================
   FLIGHT DIARY — script.js
   - Theme switching (10 variants via data-theme attribute)
   - Wraps every diary character in its own <span> for granular control
   - GSAP-powered "rope pull" animation: plane flies away and drags
     every letter off the page, letter-by-letter, in a trailing wave
===================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------------
     1. THEME SWITCHER
  ----------------------------------------------------------------*/
  const themeSelect = document.getElementById('theme-select');
  const body = document.body;

  themeSelect.addEventListener('change', (e) => {
    body.setAttribute('data-theme', e.target.value);
  });


  /* ---------------------------------------------------------------
     2. WRAP EVERY CHARACTER OF THE DIARY TEXT IN A <span class="char">
        - Preserves paragraph structure
        - Stores original text so we can restore on reset
  ----------------------------------------------------------------*/
  const diaryText = document.getElementById('diary-text');
  const paragraphs = Array.from(diaryText.querySelectorAll('p'));

  // Keep a pristine copy of the original HTML so "reset" is perfect
  const originalHTML = diaryText.innerHTML;

  function wrapCharacters() {
    paragraphs.forEach((p) => {
      const text = p.textContent;
      p.innerHTML = ''; // clear

      text.split('').forEach((char) => {
        const span = document.createElement('span');
        span.classList.add('char');
        if (char === ' ') {
          span.classList.add('space');
          span.textContent = ' ';
        } else {
          span.textContent = char;
        }
        p.appendChild(span);
      });
    });
  }

  wrapCharacters();


  /* ---------------------------------------------------------------
     3. ELEMENT REFERENCES
  ----------------------------------------------------------------*/
  const airplaneContainer = document.getElementById('airplane-container');
  const airplane          = document.getElementById('airplane');
  const planeGroup        = document.getElementById('plane-group');
  const propeller         = document.querySelector('.propeller');
  const speechBubble      = document.getElementById('speech-bubble');
  const hintText          = document.getElementById('hint-text');
  const resetBtn          = document.getElementById('reset-btn');
  const diaryCard         = document.getElementById('diary-card');

  let isFlying = false; // guard against re-triggering mid-animation


  /* ---------------------------------------------------------------
     4. THE GRAND FLIGHT ANIMATION ("ROPE" EFFECT)
  ----------------------------------------------------------------*/
  function launchPlane() {
    if (isFlying) return;
    isFlying = true;

    // Lock hover bubble + stop idle bobbing
    airplaneContainer.classList.add('locked');
    airplane.classList.add('flying');

    // Fade the hint text out gracefully
    gsap.to(hintText, { opacity: 0, duration: 0.4, ease: 'power1.out' });

    // Grab every single character span, in reading order (this is our "rope" chain)
    const allChars = Array.from(diaryText.querySelectorAll('.char'));

    // Compute viewport-based travel distances so the plane truly exits the screen
    const exitX = window.innerWidth * 1.3;
    const exitY = -window.innerHeight * 0.9;

    // Master timeline keeps everything perfectly synced
    const tl = gsap.timeline({
      defaults: { ease: 'power1.inOut' },
      onComplete: () => {
        // Reveal the "bring it back" button once everything has flown off
        resetBtn.classList.add('visible');
      }
    });

    /* --- 4a. Plane takeoff: a dynamic, organic flight path ---
       A short anticipation dip, then a swooping climb across/off the screen.
       Multiple waypoints give the curve an "alive" feel rather than a
       straight robotic line. */
    tl.to(planeGroup, {
        x: -8,
        y: 6,
        rotation: -4,
        duration: 0.18,
        ease: 'power2.out'
      })
      .to(planeGroup, {
        x: 60,
        y: -20,
        rotation: 8,
        scale: 1.05,
        duration: 0.5,
        ease: 'power2.inOut'
      })
      .to(planeGroup, {
        x: exitX * 0.55,
        y: exitY * 0.45,
        rotation: 18,
        scale: 1.1,
        duration: 0.9,
        ease: 'power1.in'
      }, '<0.05')
      .to(planeGroup, {
        x: exitX,
        y: exitY,
        rotation: 28,
        scale: 0.6,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.in'
      });

    // Speed up the propeller as the plane accelerates away
    gsap.to(propeller, { duration: 0.06, ease: 'none' });


    /* --- 4b. The "Rope": pull every letter off, one by one ---
       Each character is yanked along roughly the same trajectory as the
       plane, but with a tiny incremental delay per character — this is
       what creates the trailing, wave-like "rope pulling" illusion.
       The whole pull begins a beat after takeoff, so it visually reads
       as the plane's invisible rope going taut and dragging the words. */
    const ropeStartDelay = 0.35;     // wait until the plane has lifted off
    const perCharDelay   = 0.022;    // stagger between consecutive letters
    const pullDuration   = 0.85;     // how long each letter takes to fly off

    allChars.forEach((charEl, index) => {
      // Slight randomized variance so the wave feels organic, not mechanical
      const jitter = (Math.random() - 0.5) * 0.04;

      // Each subsequent letter flies a touch farther, mimicking a rope
      // whipping outward with increasing slack
      const travelMultiplier = 1 + (index / allChars.length) * 0.6;

      tl.to(charEl, {
        x: () => (exitX * 0.5) * travelMultiplier,
        y: () => (exitY * 0.5) * travelMultiplier - 30,
        rotation: () => 25 + Math.random() * 50,
        opacity: 0,
        scale: 0.4,
        duration: pullDuration,
        ease: 'power2.in'
      }, ropeStartDelay + index * perCharDelay + jitter);
    });
  }


  /* ---------------------------------------------------------------
     5. RESET — restore the diary to its original, untouched state
  ----------------------------------------------------------------*/
  function resetDiary() {
    // Restore plane to its resting position with a gentle settle
    gsap.to(planeGroup, {
      x: 0, y: 0, rotation: 0, scale: 1, opacity: 1,
      duration: 0.7,
      ease: 'back.out(1.4)',
      onComplete: () => {
        airplane.classList.remove('flying');
        airplaneContainer.classList.remove('locked');
      }
    });

    // Re-create the diary text and characters fresh
    diaryText.innerHTML = originalHTML;
    // Re-grab paragraph refs (DOM was replaced) and re-wrap
    const freshParagraphs = Array.from(diaryText.querySelectorAll('p'));
    freshParagraphs.forEach((p) => {
      const text = p.textContent;
      p.innerHTML = '';
      text.split('').forEach((char) => {
        const span = document.createElement('span');
        span.classList.add('char');
        if (char === ' ') {
          span.classList.add('space');
          span.textContent = ' ';
        } else {
          span.textContent = char;
        }
        p.appendChild(span);
      });
    });

    // Fade the hint text back in
    gsap.to(hintText, { opacity: 0.85, duration: 0.6, ease: 'power1.out', delay: 0.2 });

    // Hide reset button
    resetBtn.classList.remove('visible');

    isFlying = false;
  }


  /* ---------------------------------------------------------------
     6. EVENT LISTENERS
  ----------------------------------------------------------------*/
  airplaneContainer.addEventListener('click', launchPlane);
  resetBtn.addEventListener('click', resetDiary);

  // Keyboard accessibility: allow Enter/Space on focused airplane
  airplaneContainer.setAttribute('tabindex', '0');
  airplaneContainer.setAttribute('role', 'button');
  airplaneContainer.setAttribute('aria-label', 'Click to make the airplane fly away with the diary text');

  airplaneContainer.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      launchPlane();
    }
  });

});