const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('primary-navigation');

if (menuToggle && navigation) {
  const closeMenu = () => {
    navigation.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    navigation.classList.toggle('is-open', !isOpen);
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  });

  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
}

const dialog = document.getElementById('review-dialog');
const openReviewButtons = [
  document.getElementById('open-review'),
  document.getElementById('open-review-bottom')
];
const closeReview = document.getElementById('close-review');
const ratingButtons = [...document.querySelectorAll('.rating-stars button')];
const ratingValue = document.getElementById('rating-value');

openReviewButtons.forEach(button => {
  button?.addEventListener('click', () => {
    if (typeof dialog.showModal === 'function') dialog.showModal();
  });
});

closeReview?.addEventListener('click', () => dialog.close());

ratingButtons.forEach(button => {
  button.addEventListener('click', () => {
    const value = Number(button.dataset.value);
    ratingValue.value = String(value);
    ratingButtons.forEach((item, index) => {
      item.classList.toggle('active', index < value);
    });
  });
});

dialog?.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

const reviewSort = document.getElementById('review-sort');
const reviewGrid = document.getElementById('review-grid');

reviewSort?.addEventListener('change', () => {
  const cards = [...reviewGrid.querySelectorAll('.review-card')];
  cards.sort((a, b) => {
    if (reviewSort.value === 'highest') {
      return Number(b.dataset.rating) - Number(a.dataset.rating);
    }
    if (reviewSort.value === 'lowest') {
      return Number(a.dataset.rating) - Number(b.dataset.rating);
    }
    return new Date(b.dataset.date) - new Date(a.dataset.date);
  });
  cards.forEach(card => reviewGrid.appendChild(card));
});

const reviewForm = document.getElementById('review-form');

reviewForm?.addEventListener('submit', event => {
  event.preventDefault();

  if (Number(ratingValue.value) === 0) {
    document.getElementById('rating-stars').focus();
    alert('Escolha uma nota antes de enviar sua avaliação.');
    return;
  }

  const name = document.getElementById('review-name').value.trim();
  const comment = document.getElementById('review-comment').value.trim();
  const rating = Number(ratingValue.value);

  if (!name || !comment) return;

  const initials = name.split(' ').slice(0, 2).map(part => part[0]).join('').toUpperCase();
  const today = new Date();
  const dateKey = today.toISOString().slice(0, 10);
  const dateText = today.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });

  const card = document.createElement('article');
  card.className = 'review-card';
  card.dataset.rating = String(rating);
  card.dataset.date = dateKey;

  const cardHead = document.createElement('div');
  cardHead.className = 'review-card-head';
  const customer = document.createElement('div');
  customer.className = 'customer';
  const avatar = document.createElement('span');
  avatar.className = 'avatar avatar-purple';
  avatar.textContent = initials;
  const customerInfo = document.createElement('div');
  const customerName = document.createElement('h3');
  customerName.textContent = name;
  const time = document.createElement('time');
  time.dateTime = dateKey;
  time.textContent = dateText;
  customerInfo.append(customerName, time);
  customer.append(avatar, customerInfo);

  const stars = document.createElement('span');
  stars.className = 'card-stars';
  stars.setAttribute('aria-label', `${rating} estrelas`);
  for (let index = 0; index < 5; index += 1) {
    const star = document.createElement('span');
    star.textContent = '★';
    if (index >= rating) star.style.color = '#d9ccd7';
    stars.appendChild(star);
  }

  cardHead.append(customer, stars);
  const paragraph = document.createElement('p');
  paragraph.textContent = `“${comment}”`;
  const tags = document.createElement('div');
  tags.className = 'review-tags';
  const tag = document.createElement('span');
  tag.textContent = 'Avaliação enviada';
  tags.appendChild(tag);
  card.append(cardHead, paragraph, tags);

  reviewGrid.prepend(card);
  reviewForm.reset();
  ratingValue.value = '0';
  ratingButtons.forEach(button => button.classList.remove('active'));
  dialog.close();
  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
