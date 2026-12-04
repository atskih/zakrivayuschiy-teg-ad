document.querySelectorAll('.card').forEach((card) => {
  const heart = card.querySelector('.like-icon');
  const iconButton = card.querySelector('.card__icon-button');
  const likeButton = card.querySelector('.card__like-button');
  const label = likeButton.querySelector('.button__text');
  let labelUpdate;

  function toggleLike() {
    const isLiked = heart.classList.toggle('is-liked');

    iconButton.setAttribute('aria-pressed', String(isLiked));
    clearTimeout(labelUpdate);
    labelUpdate = setTimeout(() => {
      label.textContent = isLiked ? 'Unlike' : 'Like';
    }, 500);
  }

  iconButton.addEventListener('click', toggleLike);
  likeButton.addEventListener('click', toggleLike);
});
