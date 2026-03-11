let This is My first website + "Hello";

alert("Hello, " + This is My first website);
const links = document.querySelectorAll('nav a');

for (const link of links) {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').slice(1);
    const targetSection = document.getElementById(targetId);
    if(targetSection){
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

const heroBtn = document.querySelector('.hero .btn');
heroBtn.addEventListener('click', () => {
  document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
});

const form = document.querySelector('.contact form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you for your message! I will reply soon.');
  form.reset();
});

const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY + 100;
  sections.forEach(section => {
    if(scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight){
      links.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`nav a[href="#${section.id}"]`);
      if(activeLink) activeLink.classList.add('active');
    }
  });
});

