function bindChoices(group, select) {
  const buttons = group.querySelectorAll('.steps button');
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(item => item.setAttribute('aria-pressed',String(item === button)));
    select(button);
  }));
}

document.querySelectorAll('[data-gallery]').forEach(figure => {
  const image = figure.querySelector('img');
  const caption = figure.querySelector('figcaption');
  bindChoices(figure, ({dataset}) => {
    image.src = dataset.src;
    image.alt = dataset.alt;
    caption.textContent = dataset.caption;
  });
});

document.querySelectorAll('.map-demo').forEach(map => {
  bindChoices(map, button => {
    const metres = Number(button.dataset.error);
    const x = 115 + 370 * metres / 709;
    map.querySelector('#pin').setAttribute('cx', x);
    map.querySelector('#distance').setAttribute('d', 'M115 145H' + x);
    map.querySelector('#miss').textContent = metres + ' m away';
    map.querySelector('.caption').textContent =
      'House ' + button.textContent + ' · ' + metres + ' m away. Visual landmarks only. Illustrative map.';
  });
});
