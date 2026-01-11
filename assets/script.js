// Small interactive behaviors: mobile nav toggle and product modal
document.addEventListener('DOMContentLoaded', function(){
  // year
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  // mobile nav
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle && navToggle.addEventListener('click', function(){
    mainNav.classList.toggle('open');
  });

  // product modal
  const modal = document.getElementById('productModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('.btn-outline').forEach(btn => {
    btn.addEventListener('click', function(){
      const title = btn.dataset.product;
      const price = btn.dataset.price;
      const image = btn.dataset.image;
      modalImage.src = image;
      modalImage.alt = title;
      modalTitle.textContent = title;
      modalPrice.textContent = price;
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  modalClose && modalClose.addEventListener('click', function(){
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  });

  modal.addEventListener('click', function(e){
    if(e.target === modal) { modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  });
});
