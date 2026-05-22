const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

/* tutup menu saat klik link */
document.querySelectorAll('#navMenu a').forEach(link=>{
  link.onclick = () => navMenu.classList.remove('active');
});

/* smooth scroll */
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.onclick=e=>{
    e.preventDefault();
    document.querySelector(link.getAttribute('href'))
      .scrollIntoView({behavior:'smooth'});
  }
});
