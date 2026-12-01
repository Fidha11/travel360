let guideBackTab = 'explore';

function guideList(items) {
  return `<ul>${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
}

function guideGallery(images) {
  if (!images.length) return '';
  return `<div class="guide-gallery">${images.map(({ id, name, file }) => `
    <figure>
      <img src="assets/images/${esc(id)}.webp" alt="${esc(name)}" loading="lazy">
      <figcaption>${esc(name)} <a href="${commons({file})}" target="_blank" rel="noopener">Photo source / license ↗</a></figcaption>
    </figure>`).join('')}</div>`;
}

function openDestinationGuide(id) {
  const destination = dest(id);
  const guide = destinationGuides[id];
  if (!guide) return;
  guideBackTab = activeTab === 'countries' || activeTab === 'saved' ? activeTab : 'explore';
  const backLabel = { countries: 'Countries', saved: 'Saved trips', explore: 'Explore' }[guideBackTab];
  const place = destination.name + ', ' + destination.state;
  const gallery = guidePhotos.filter(image => image.id.startsWith(id + '-'));
  const foodImages = gallery.filter(image => image.food);
  const placeImages = gallery.filter(image => !image.food);

  $('guide').innerHTML = `
    <div class="sectionhead">
      <button class="secondary" data-tab="${guideBackTab}">← ${backLabel}</button>
      <button data-plan="${id}">Plan this trip</button>
    </div>
    <div class="panel guide-intro">
      ${photo(destination)}
      <div>
        <p class="muted">${esc(destination.state)}</p>
        <h2 tabindex="-1" id="guideTitle">${esc(destination.name)}</h2>
        <p>${esc(guide.overview)}</p>
        <h3>Start here</h3>
        <p>${esc(guide.first)}</p>
        <a href="${countryMaps(place)}" target="_blank" rel="noopener">Open destination map ↗</a>
      </div>
    </div>
    <div class="panel">
      <h3>Places to see</h3>
      ${guideGallery(placeImages)}
      <ul>${destination.spots.map(([spot]) =>
        `<li><a href="${countryMaps(spot + ', ' + place)}" target="_blank" rel="noopener">${esc(spot)} map ↗</a></li>`).join('')}</ul>
    </div>
    <div class="guide-topics">
      <div class="panel"><h3>Local food to try</h3>${guideList(guide.food)}${guideGallery(foodImages)}</div>
      <div class="panel"><h3>Culture</h3>${guideList(guide.culture)}</div>
      <div class="panel"><h3>Things to do</h3>${guideList(guide.activities)}</div>
    </div>`;
  tab('guide');
  $('guideTitle').focus({ preventScroll: true });
}

document.addEventListener('click', event => {
  const button = event.target.closest('button[data-guide]');
  if (button) openDestinationGuide(button.dataset.guide);
});
