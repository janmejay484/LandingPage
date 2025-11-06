// mobile nav toggle
const burger  = document.querySelector('.burger');
const navList = document.querySelector('.main-nav ul');

burger.addEventListener('click', ()=>{
  navList.classList.toggle('open');
});

// Video play/pause with overlay 
const video = document.querySelector('#productVideo');
const playBtn = document.querySelector('#videoPlay');

function updateOverlay() {
  if (video.paused) {
    playBtn.classList.remove('hidden');
    playBtn.setAttribute('aria-pressed', 'false');
  } else {
    playBtn.classList.add('hidden');
    playBtn.setAttribute('aria-pressed', 'true');
  }
}

playBtn.addEventListener('click', () => {
  video.play();
  updateOverlay();
});

video.addEventListener('click', () => {
  if (video.paused) video.play(); else video.pause();
  updateOverlay();
});

video.addEventListener('play', updateOverlay);
video.addEventListener('pause', updateOverlay);

//  Testimonials carousel
const track = document.querySelector('#testimonialTrack');
const slides = Array.from(track.children);
const dots = Array.from(document.querySelectorAll('.dots .dot'));
let idx = 0;
let autoTimer = null;

function goTo(i) {
  idx = (i + slides.length) % slides.length;
  const offset = -idx * 100;
  track.style.transform = `translateX(${offset}%)`;
  dots.forEach((d, k) => d.setAttribute('aria-selected', String(k === idx)));
}

function autoSlide() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => goTo(idx + 1), 5000);
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => { goTo(i); autoSlide(); });
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { goTo(idx + 1); autoSlide(); }
  if (e.key === 'ArrowLeft') { goTo(idx - 1); autoSlide(); }
});

goTo(0);
autoSlide();

document.addEventListener('DOMContentLoaded', () => {
  const plans = Array.from(document.querySelectorAll('#pricing .plan'));
  if (!plans.length) return;

  const defaultActive = document.querySelector('#pricing .plan.is-active')
                       || plans[Math.floor(plans.length / 2)];

  const setActive = (card) => {
    plans.forEach(p => p.classList.remove('is-active'));
    card.classList.add('is-active');
  };


  setActive(defaultActive);

  plans.forEach(p => {
    p.addEventListener('mouseenter', () => setActive(p));
    p.addEventListener('focusin',  () => setActive(p));
  });

  // Optional: snap back to center card when mouse leaves the row
  // document.querySelector('#pricing .plans')
  //   .addEventListener('mouseleave', () => setActive(defaultActive));
});

//  Modal (subscribe + contact success) 
const modal = document.getElementById('modal');
const modalClose = modal.querySelector('.modal-close');
const modalOk = modal.querySelector('.modal-ok');
const body = document.body;

function openModal(message = 'Your query sent successfully') {
  modal.querySelector('#modalTitle').textContent = message;
  modal.classList.add('open');
  body.classList.add('no-scroll');
}
function closeModal() {
  modal.classList.remove('open');
  body.classList.remove('no-scroll');
}

modalClose.addEventListener('click', closeModal);
modalOk.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

// Contact form (HTML5 validation is already on inputs)
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.checkValidity()) { form.reportValidity(); return; }
  openModal('Your query sent successfully');
  form.reset();
});

// Newsletter subscribe (re-uses same modal)
document.getElementById('openSubscribeModal').addEventListener('click', () => {
  const email = document.getElementById('email');
  if (!email.checkValidity()) { email.reportValidity(); return; }
  openModal('Subscribed successfully');
});
