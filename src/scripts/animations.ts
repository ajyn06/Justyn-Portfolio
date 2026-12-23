import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const INTRO_SECONDS = 1.5;

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Looping animations are removed and one-off reveals finish almost instantly.
export function applyReducedMotion(): void {
  if (!prefersReducedMotion) return;

  gsap.globalTimeline.getChildren().forEach((animation) => {
    if (animation.repeat() === -1) animation.kill();
  });
  gsap.globalTimeline.timeScale(100);
}

export function initIntroAnimation(onComplete: () => void): void {
  const intro = document.getElementById('intro');
  if (!intro) {
    onComplete();
    return;
  }

  if (document.documentElement.hasAttribute('data-skip-intro')) {
    intro.remove();
    onComplete();
    return;
  }

  const nameChars = intro.querySelectorAll('.intro__name-char');
  const role = intro.querySelector('.intro__role');
  const line = intro.querySelector('.intro__line');
  const overlayLeft = intro.querySelector('.intro__overlay--left');
  const overlayRight = intro.querySelector('.intro__overlay--right');
  const background = intro.querySelector('.intro__background');

  const tl = gsap.timeline({
    onComplete: () => {
      document.documentElement.style.overflow = '';
      intro.remove();
      onComplete();
    }
  });

  gsap.set(nameChars, { opacity: 0, y: '100%', rotateX: -90 });
  gsap.set(role, { opacity: 0, y: 30 });
  gsap.set(line, { width: 0 });
  gsap.set([overlayLeft, overlayRight], { scaleX: 0 });

  tl.to(nameChars, {
    opacity: 1,
    y: '0%',
    rotateX: 0,
    duration: 0.8,
    stagger: {
      each: 0.05,
      from: 'start'
    },
    ease: 'back.out(1.7)'
  });

  tl.to(role, {
    opacity: 1,
    y: 0,
    duration: 0.6,
    ease: 'power3.out'
  }, '-=0.3');

  tl.to(line, {
    width: '150px',
    duration: 0.8,
    ease: 'power2.out'
  }, '-=0.4');

  tl.to({}, { duration: 0.6 });

  tl.to(nameChars, {
    y: '-50%',
    opacity: 0,
    duration: 0.4,
    stagger: {
      each: 0.02,
      from: 'center'
    },
    ease: 'power2.in'
  });

  tl.to([role, line], {
    opacity: 0,
    y: -20,
    duration: 0.3,
    ease: 'power2.in'
  }, '-=0.3');

  tl.to([overlayLeft, overlayRight], {
    scaleX: 1,
    duration: 0.5,
    ease: 'power3.inOut'
  }, '-=0.2');

  tl.to(background, {
    opacity: 0,
    duration: 0.3
  });

  tl.to(intro, {
    y: '-100%',
    duration: 0.6,
    ease: 'power3.inOut'
  }, '-=0.2');

  tl.timeScale(tl.duration() / INTRO_SECONDS);
}

export function initAnimations(): void {
  initFadeInAnimations();
  initSlideAnimations();
  initStaggerAnimations();
  initNavbarAnimation();
  initAboutAnimation();
  initSectionTitleAnimations();
}

function initFadeInAnimations(): void {
  const fadeElements = document.querySelectorAll('[data-animate="fade"]');
  
  fadeElements.forEach((element) => {
    gsap.fromTo(
      element,
      {
        opacity: 0,
        y: 30,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

function initSlideAnimations(): void {
  const slideLeftElements = document.querySelectorAll('[data-animate="slide-left"]');
  const slideRightElements = document.querySelectorAll('[data-animate="slide-right"]');

  slideLeftElements.forEach((element) => {
    gsap.fromTo(
      element,
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  slideRightElements.forEach((element) => {
    gsap.fromTo(
      element,
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

function initStaggerAnimations(): void {
  const staggerContainers = document.querySelectorAll('[data-animate="stagger"]');

  staggerContainers.forEach((container) => {
    const children = container.children;
    
    gsap.fromTo(
      children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

function initNavbarAnimation(): void {
  const navbar = document.querySelector('[data-navbar]');
  if (!navbar) return;

  let lastScrollY = window.scrollY;

  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
      const scrollY = window.scrollY;
      const direction = scrollY > lastScrollY ? 'down' : 'up';
      
      if (direction === 'down' && scrollY > 100) {
        gsap.to(navbar, { y: -100, duration: 0.3, ease: 'power2.out' });
      } else {
        gsap.to(navbar, { y: 0, duration: 0.3, ease: 'power2.out' });
      }
      
      lastScrollY = scrollY;
    },
  });
}

export function initHeroAnimation(): void {
  const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
  const typingText = document.querySelector('.typing-text') as HTMLElement;
  const typingCursor = document.querySelector('.typing-cursor') as HTMLElement;
  const nameToType = 'JUSTYN RUBANTE.';

  gsap.set('[data-hero="image"]', { opacity: 0, scale: 0.8, x: 100 });
  gsap.set('[data-hero="greeting"]', { opacity: 0, y: 20 });
  gsap.set('[data-hero="title"]', { opacity: 0 });
  gsap.set('[data-hero="subtitle"]', { opacity: 0, y: 30 });
  gsap.set('[data-hero="buttons"]', { opacity: 0, y: 20 });
  gsap.set('[data-hero="cv"]', { opacity: 0, y: 20 });

  if (typingText && !prefersReducedMotion) {
    typingText.textContent = '';
    let charIndex = 0;
    const typeCharacter = () => {
      if (charIndex < nameToType.length) {
        typingText.textContent = nameToType.substring(0, charIndex + 1);
        charIndex++;
        setTimeout(typeCharacter, 80);
      } else {
        setTimeout(() => {
          if (typingCursor) {
            gsap.to(typingCursor, { opacity: 0, duration: 0.3 });
          }
        }, 1500);
      }
    };

    setTimeout(typeCharacter, 300);
  }

  timeline
    .to(
      '[data-hero="image"]',
      { opacity: 1, scale: 1, x: 0, duration: 1, ease: 'back.out(1.2)' }
    )
    .to(
      '[data-hero="greeting"]',
      { opacity: 1, y: 0, duration: 0.5 },
      '-=0.7'
    )
    .to(
      '[data-hero="title"]',
      { opacity: 1, duration: 0.4 },
      '-=0.4'
    )
    .to(
      '[data-hero="subtitle"]',
      { opacity: 1, y: 0, duration: 0.6 },
      '-=0.2'
    )
    .to(
      '[data-hero="buttons"]',
      { opacity: 1, y: 0, duration: 0.5 },
      '-=0.3'
    )
    .to(
      '[data-hero="cv"]',
      { opacity: 1, y: 0, duration: 0.5 },
      '-=0.3'
    );

  const imageWrapper = document.querySelector('[data-hero="image"]');
  if (imageWrapper) {
    gsap.to(imageWrapper, {
      y: -15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }

  const imageGlow = document.querySelector('.hero-image-glow');
  if (imageGlow) {
    gsap.to(imageGlow, {
      scale: 1.1,
      opacity: 0.6,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }

  const heroName = document.querySelector('.hero-name') as HTMLElement;
  if (heroName) {
    gsap.to(heroName, {
      backgroundPosition: '200% center',
      duration: 3,
      repeat: -1,
      ease: 'none',
      delay: 1.5 
    });
  }
}

export function initBackgroundAnimation(): void {
  const circle1 = document.querySelector('.bg-gradient__circle--1');
  const circle2 = document.querySelector('.bg-gradient__circle--2');
  const circle3 = document.querySelector('.bg-gradient__circle--3');

  if (!circle1 || !circle2 || !circle3) return;

  const tl1 = gsap.timeline({ repeat: -1, yoyo: true });
  tl1.to(circle1, { x: 300, y: 200, duration: 10, ease: 'sine.inOut' })
     .to(circle1, { x: 150, y: 350, duration: 12, ease: 'sine.inOut' })
     .to(circle1, { x: -100, y: 150, duration: 10, ease: 'sine.inOut' });

  const tl2 = gsap.timeline({ repeat: -1, yoyo: true });
  tl2.to(circle2, { x: -250, y: -200, duration: 12, ease: 'sine.inOut' })
     .to(circle2, { x: -100, y: -350, duration: 10, ease: 'sine.inOut' })
     .to(circle2, { x: 200, y: -150, duration: 11, ease: 'sine.inOut' });

  const tl3 = gsap.timeline({ repeat: -1, yoyo: true });
  tl3.to(circle3, { x: 200, y: -180, duration: 14, ease: 'sine.inOut' })
     .to(circle3, { x: -180, y: 120, duration: 12, ease: 'sine.inOut' })
     .to(circle3, { x: -50, y: -250, duration: 13, ease: 'sine.inOut' });

  [circle1, circle2, circle3].forEach((circle, i) => {
    gsap.to(circle, {
      scale: 1.25 + i * 0.1,
      duration: 7 + i * 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  });
}

export function smoothScrollTo(target: string): void {
  const element = document.querySelector(target);
  if (!element) return;

  gsap.to(window, {
    duration: 1,
    scrollTo: { y: element, offsetY: 80 },
    ease: 'power2.inOut',
  });
}

export function initThemeToggle(): void {
  const toggleBtn = document.querySelector('[data-theme-toggle]') as HTMLButtonElement | null;
  if (!toggleBtn) return;

  const iconSun = toggleBtn.querySelector('.icon-sun') as SVGElement | null;
  const iconMoon = toggleBtn.querySelector('.icon-moon') as SVGElement | null;

  const saved = localStorage.getItem('theme');
  if (saved === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  toggleBtn.addEventListener('click', () => {
    const isCurrentlyDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const tl = gsap.timeline();

    tl.to(toggleBtn, {
      rotation: isCurrentlyDark ? 360 : -360,
      scale: 0.6,
      duration: 0.3,
      ease: 'power2.in',
    });

    if (iconSun && iconMoon) {
      tl.to(
        iconSun,
        { opacity: isCurrentlyDark ? 0 : 1, duration: 0.15, ease: 'power1.inOut' },
        '-=0.15'
      );
      tl.to(
        iconMoon,
        { opacity: isCurrentlyDark ? 1 : 0, duration: 0.15, ease: 'power1.inOut' },
        '<'
      );
    }

    tl.call(() => {
      if (isCurrentlyDark) {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
      } else {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
      }
    });

    tl.to(toggleBtn, {
      scale: 1,
      duration: 0.35,
      ease: 'back.out(1.7)',
    });

    tl.set(toggleBtn, { rotation: 0 });
  });
}

export function initAboutAnimation(): void {
  const aboutContent = document.querySelector('[data-about="content"]');
  const aboutEducation = document.querySelector('[data-about="education"]');
  const educationItems = document.querySelectorAll('[data-education="item"]');

  if (!aboutContent && !aboutEducation) return;

  if (aboutContent) {
    gsap.fromTo(
      aboutContent,
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: aboutContent,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );

    const highlights = aboutContent.querySelectorAll('.highlight');
    gsap.fromTo(
      highlights,
      { opacity: 0.5 },
      {
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: aboutContent,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      }
    );
  }

  if (aboutEducation) {
    gsap.fromTo(
      aboutEducation,
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: aboutEducation,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }

  if (educationItems.length > 0) {
    gsap.fromTo(
      educationItems,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: educationItems[0],
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
    educationItems.forEach((item) => {
      const imageWrapper = item.querySelector('.education-image-wrapper');
      const dot = item.querySelector('.timeline-dot');
      const degree = item.querySelector('.education-degree');

      if (imageWrapper) {
        gsap.set(imageWrapper, { 
          maxHeight: 0, 
          opacity: 0, 
          marginTop: 0,
          overflow: 'hidden'
        });

        item.addEventListener('mouseenter', () => {
          gsap.to(imageWrapper, {
            maxHeight: 300,
            opacity: 1,
            marginTop: 16,
            duration: 0.5,
            ease: 'power2.out',
          });

          if (dot) {
            gsap.to(dot, {
              scale: 1.3,
              boxShadow: '0 0 20px rgba(116, 10, 3, 0.6)',
              duration: 0.3,
              ease: 'power2.out',
            });
          }

          if (degree) {
            gsap.to(degree, {
              color: 'var(--accent-text)',
              duration: 0.3,
              ease: 'power2.out',
            });
          }
        });

        item.addEventListener('mouseleave', () => {
          gsap.to(imageWrapper, {
            maxHeight: 0,
            opacity: 0,
            marginTop: 0,
            duration: 0.4,
            ease: 'power2.in',
          });

          if (dot) {
            gsap.to(dot, {
              scale: 1,
              boxShadow: 'none',
              duration: 0.3,
              ease: 'power2.out',
            });
          }

          if (degree) {
            const textColor = getComputedStyle(document.documentElement).getPropertyValue('--text-color').trim();
            gsap.to(degree, {
              color: textColor || '#f0e6e6',
              duration: 0.3,
              ease: 'power2.out',
            });
          }
        });
      }
    });
  }
}

function initSectionTitleAnimations(): void {
  const experienceTitle = document.querySelector('.experience-title') as HTMLElement;
  if (experienceTitle) {
    gsap.fromTo(experienceTitle, 
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: experienceTitle,
          start: 'top 85%'
        }
      }
    );

    gsap.to(experienceTitle, {
      backgroundPosition: '200% center',
      duration: 3,
      repeat: -1,
      ease: 'none'
    });
  }

  const aboutTitle = document.querySelector('.about-title') as HTMLElement;
  if (aboutTitle) {
    gsap.fromTo(aboutTitle,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: aboutTitle,
          start: 'top 85%'
        }
      }
    );

    gsap.to(aboutTitle, {
      backgroundPosition: '200% center',
      duration: 3,
      repeat: -1,
      ease: 'none'
    });
  }

  const projectsTitle = document.querySelector('#projects .section-title') as HTMLElement;
  if (projectsTitle) {
    gsap.fromTo(projectsTitle,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: projectsTitle,
          start: 'top 85%'
        }
      }
    );

    gsap.to(projectsTitle, {
      backgroundPosition: '200% center',
      duration: 3,
      repeat: -1,
      ease: 'none'
    });
  }

  const contactTitle = document.querySelector('#contact .section-title') as HTMLElement;
  if (contactTitle) {
    gsap.fromTo(contactTitle,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: contactTitle,
          start: 'top 85%'
        }
      }
    );

    gsap.to(contactTitle, {
      backgroundPosition: '200% center',
      duration: 3,
      repeat: -1,
      ease: 'none'
    });
  }
}

export function initScrollProgress(): void {
  const scrollBar = document.querySelector('.scroll-progress__bar') as HTMLElement;
  
  if (!scrollBar) return;

  const updateScrollProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    gsap.to(scrollBar, {
      height: `${scrollPercent}%`,
      duration: 0.1,
      ease: 'power1.out'
    });
  };

  updateScrollProgress();

  ScrollTrigger.create({
    trigger: document.body,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: updateScrollProgress
  });

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
}
