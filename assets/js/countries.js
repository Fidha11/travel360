const countryLabels = new Intl.DisplayNames(['en'], { type: 'region' });
const countryEntries = Object.entries(isoCountries)
  .map(([code, officialName]) => ({ code, name: countryLabels.of(code), officialName }))
  .sort((a, b) => a.name.localeCompare(b.name));

const countryCodes = {
  India: 'IN',
  'United Arab Emirates': 'AE',
  Singapore: 'SG',
  Japan: 'JP',
  France: 'FR',
  'United Kingdom': 'GB',
  Italy: 'IT',
  'United States': 'US',
  Brazil: 'BR',
  Egypt: 'EG',
  'South Africa': 'ZA',
  Australia: 'AU',
  Switzerland: 'CH',
  Morocco: 'MA'
};

const countryAliases = {
  GB: 'UK Britain',
  US: 'USA America',
  AE: 'UAE',
  CH: 'Swiss',
  MA: 'Maroc',
  CI: 'Ivory Coast',
  CZ: 'Czech Republic',
  KR: 'South Korea',
  KP: 'North Korea'
};

const countryMaps = place => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place);
const countryDirections = place => 'https://www.google.com/maps/dir/?api=1&origin='
  + encodeURIComponent(val('origin').trim()) + '&destination=' + encodeURIComponent(place);

let selectedCountry = 'IN';

function renderCountryDetails(entry) {
  if (!entry) {
    $('countryDetails').innerHTML = '<p class="panel">Try another country name.</p>';
    return;
  }

  const featured = D.filter(destination => (destination.region ? countryCodes[destination.state] : 'IN') === entry.code);
  $('countryDetails').innerHTML = `
    <div class="panel">
      <h2>${esc(entry.name)}</h2>
      <a href="${countryMaps(entry.name)}" target="_blank" rel="noopener">Open country map ↗</a>
      ${featured.length ? '' : '<p class="muted">Destination guides are coming later. Explore the country on the map.</p>'}
    </div>
    <div class="grid">${featured.map(d => {
      const place = d.name + ', ' + entry.name;
      return `<article class="trip">
        ${photo(d)}
        <div class="body">
          <h3>${esc(d.name)}</h3>
          <ul class="country-spots">${d.spots.map(([spot]) => `<li><a href="${countryMaps(spot + ', ' + place)}" target="_blank" rel="noopener">${esc(spot)} ↗</a></li>`).join('')}</ul>
          <div class="country-map-links">
            <a href="${countryMaps(place)}" target="_blank" rel="noopener">City map ↗</a>
            <a href="${countryDirections(place)}" target="_blank" rel="noopener">Directions ↗</a>
          </div>
          <div class="actions"><button data-guide="${d.id}">Explore guide</button><button class="secondary" data-plan="${d.id}">Plan trip</button></div>
        </div>
      </article>`;
    }).join('')}</div>`;
}

function renderCountryDirectory() {
  const query = val('countrySearch').trim().toLowerCase();
  const matches = countryEntries.filter(({code, name, officialName}) =>
    [name, officialName, countryAliases[code]].some(label => label?.toLowerCase().includes(query)));
  const selected = matches.find(entry => entry.code === selectedCountry) ?? matches[0];
  if (selected) selectedCountry = selected.code;
  $('countryCount').textContent = matches.length + ' of ' + countryEntries.length + ' countries and territories';
  $('countryList').innerHTML = matches.map(({code, name}) =>
    `<button type="button" data-country="${code}" aria-pressed="${code === selectedCountry}">${esc(name)}</button>`).join('');
  renderCountryDetails(selected);
}

$('countrySearch').addEventListener('input', renderCountryDirectory);
$('countryList').addEventListener('click', event => {
  const button = event.target.closest('[data-country]');
  if (!button) return;
  selectedCountry = button.dataset.country;
  $('countryList').querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  renderCountryDetails(countryEntries.find(entry => entry.code === selectedCountry));
});
document.querySelector('[data-tab=countries]').addEventListener('click', renderCountryDirectory);
