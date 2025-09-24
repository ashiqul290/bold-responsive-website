
const menuIcon = document.querySelector('#menu-icon');


menuIcon.addEventListener('click', () => {
  menuIcon.classList.toggle('fa-bars');
  navbar.classList.toggle('active');
});

const activePage = () => { 
  const barsBox = document.querySelector('.fa-bars');


  navLinks.forEach(link => { 
    link.classList.remove('active');
  });

  barsBox.classList.remove('active');
  setTimeout(() => {
    barsBox.classList.add('active');
    
  }, 1100);

}