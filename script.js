document.addEventListener('DOMContentLoaded', () => {
  renderStory(saga);
  buildCharacterCards(saga);
  buildPlaceCards(saga);
});

function renderStory(saga) {
  const container = document.getElementById('story-container');

  if (!container) {
    console.error('Elementið #story-container fannst ekki.');
    return;
  }

  container.innerHTML = '';

  saga.kaflar.forEach(kafli => {
    const tablet = document.createElement('section');
    tablet.className = 'tablet';

    const meta = document.createElement('div');
    meta.className = 'meta-box';
    meta.textContent = `Leirtafla ${kafli.id} • ${kafli.stada}`;

    const heading = document.createElement('h2');
    heading.textContent = kafli.titill;

    const theme = document.createElement('p');
    theme.className = 'theme-box';
    theme.textContent = `Meginþema: ${kafli.meginþema}`;

    const people = document.createElement('p');
    people.className = 'people-box';
    people.textContent = `Persónur: ${kafli.personur.join(', ')}`;

    tablet.append(meta, heading, theme, people);

    kafli.lykilatburðir.forEach((texti, index) => {
      const details = document.createElement('details');
      details.className = 'event-item';

      const summary = document.createElement('summary');
      summary.textContent = `Atburður ${index + 1}`;

      const content = document.createElement('div');
      content.className = 'details-content';
      content.textContent = texti;

      details.append(summary, content);
      tablet.appendChild(details);
    });

    container.appendChild(tablet);
  });
}

function buildCharacterCards(saga) {
  const container = document.getElementById('character-cards');

  if (!container) {
    console.error('Elementið #character-cards fannst ekki.');
    return;
  }

  container.innerHTML = '';

  const characterMap = {};

  saga.kaflar.forEach(kafli => {
    kafli.personur.forEach(persona => {
      if (!characterMap[persona]) {
        characterMap[persona] = {
          kaflar: [],
          þemu: new Set(),
          stadir: new Set()
        };
      }

      characterMap[persona].kaflar.push(kafli.titill);
      characterMap[persona].þemu.add(kafli.meginþema);
      characterMap[persona].stadir.add(kafli.stada);
    });
  });

  Object.entries(characterMap).forEach(([nafn, data]) => {
    const card = document.createElement('article');
    card.className = 'info-card';

    const title = document.createElement('h3');
    title.textContent = nafn;

    const chapters = document.createElement('p');
    chapters.innerHTML = `<strong>Kaflar:</strong> ${data.kaflar.join(', ')}`;

    const themes = document.createElement('p');
    themes.innerHTML = `<strong>Þemu:</strong> ${[...data.þemu].join(', ')}`;

    const places = document.createElement('p');
    places.innerHTML = `<strong>Staðir:</strong> ${[...data.stadir].join(', ')}`;

    card.append(title, chapters, themes, places);
    container.appendChild(card);
  });
}

function buildPlaceCards(saga) {
  const container = document.getElementById('place-cards');

  if (!container) {
    console.error('Elementið #place-cards fannst ekki.');
    return;
  }

  container.innerHTML = '';

  const placeMap = {};

  saga.kaflar.forEach(kafli => {
    if (!placeMap[kafli.stada]) {
      placeMap[kafli.stada] = {
        kaflar: [],
        personur: new Set(),
        þemu: new Set()
      };
    }

    placeMap[kafli.stada].kaflar.push(kafli.titill);
    kafli.personur.forEach(persona => placeMap[kafli.stada].personur.add(persona));
    placeMap[kafli.stada].þemu.add(kafli.meginþema);
  });

  Object.entries(placeMap).forEach(([stadur, data]) => {
    const card = document.createElement('article');
    card.className = 'info-card';

    const title = document.createElement('h3');
    title.textContent = stadur;

    const chapters = document.createElement('p');
    chapters.innerHTML = `<strong>Kaflar:</strong> ${data.kaflar.join(', ')}`;

    const people = document.createElement('p');
    people.innerHTML = `<strong>Persónur:</strong> ${[...data.personur].join(', ')}`;

    const themes = document.createElement('p');
    themes.innerHTML = `<strong>Þemu:</strong> ${[...data.þemu].join(', ')}`;

    card.append(title, chapters, people, themes);
    container.appendChild(card);
  });
}