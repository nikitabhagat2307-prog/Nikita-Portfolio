const DISABLE_INTRO = false;
const intro = document.getElementById('intro');
function endIntro(){
  intro.classList.add('hide');
  setTimeout(function(){ intro.style.display = 'none'; }, 850);
}
let introSeen = false;
try { introSeen = !!sessionStorage.getItem('introShown'); } catch(e) {}
if (DISABLE_INTRO || introSeen) {
  intro.style.display = 'none';
} else {
  setTimeout(endIntro, 3200);
  try { sessionStorage.setItem('introShown', '1'); } catch(e) {}
}
document.getElementById('skip-intro').addEventListener('click', endIntro);
document.getElementById('yr').textContent = new Date().getFullYear();

const header = document.getElementById('site-header');
const toTop = document.getElementById('toTop');
const sections = document.querySelectorAll('section[id]');
const navA = document.querySelectorAll('.nav-links a');
function onScroll(){
  header.classList.toggle('scrolled', window.scrollY > 40);
  toTop.classList.toggle('show', window.scrollY > 600);
  let current = '';
  sections.forEach(function(sec){
    if (window.scrollY >= sec.offsetTop - 160) current = sec.id;
  });
  navA.forEach(function(a){
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop.addEventListener('click', function(){ window.scrollTo({ top: 0, behavior: 'smooth' }); });

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', function(){ navLinks.classList.toggle('open'); });
navA.forEach(function(a){ a.addEventListener('click', function(){ navLinks.classList.remove('open'); }); });

const observer = new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
    if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(function(el){ observer.observe(el); });

const filterBtns = document.querySelectorAll('.filter-btn');
const projCards = document.querySelectorAll('#projGrid .proj-card');
filterBtns.forEach(function(btn){
  btn.addEventListener('click', function(){
    filterBtns.forEach(function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
    const f = btn.dataset.filter;
    projCards.forEach(function(card){
      card.style.display = (f === 'all' || card.dataset.cat === f) ? 'flex' : 'none';
    });
  });
});

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
contactForm.addEventListener('submit', function(e){
  e.preventDefault();
  let valid = true;
  contactForm.querySelectorAll('.field').forEach(function(field){
    const input = field.querySelector('input, textarea');
    let ok = input.value.trim().length > 0;
    if (input.type === 'email' && ok) {
      ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    }
    field.classList.toggle('invalid', !ok);
    if (!ok) valid = false;
  });
  if (!valid) { formStatus.style.display = 'none'; return; }
  const name = document.getElementById('cf-name').value.trim();
  const email = document.getElementById('cf-email').value.trim();
  const subject = document.getElementById('cf-subject').value.trim();
  const message = document.getElementById('cf-message').value.trim();
  const body = 'Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message;
  formStatus.style.display = 'block';
  window.location.href = 'mailto:nikita.bhagat@iitgn.ac.in?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  contactForm.reset();
});

// Resume file is stored with the site so all links work on GitHub Pages.
document.querySelectorAll('a[data-resume]').forEach(function(a){ a.href = 'assets/resume.pdf'; });
