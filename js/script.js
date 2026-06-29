const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const carousel = document.getElementById('heroCarousel');
if (carousel) {
  const slides = Array.from(carousel.querySelectorAll('.hero-slide'));
  let currentSlide = 0;

  const showSlide = (nextIndex) => {
    slides[currentSlide].classList.remove('active');
    currentSlide = nextIndex;
    slides[currentSlide].classList.add('active');
  };

  setInterval(() => {
    showSlide((currentSlide + 1) % slides.length);
  }, 4200);
}

const selectField = document.querySelector('.select-field');
const selectButton = document.querySelector('.select-button');
const selectValue = document.querySelector('.select-value');
const selectHidden = document.getElementById('favoriteTroop');
const selectOptions = document.querySelectorAll('.select-options button');

if (selectField && selectButton) {
  const closeSelect = () => {
    selectField.classList.remove('open');
    selectButton.setAttribute('aria-expanded', 'false');
  };

  selectButton.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = selectField.classList.toggle('open');
    selectButton.setAttribute('aria-expanded', String(isOpen));
  });

  selectOptions.forEach((option) => {
    option.addEventListener('click', (event) => {
      event.stopPropagation();
      const value = option.dataset.value;
      selectValue.textContent = value;
      selectHidden.value = value;
      closeSelect();
    });
  });

  document.addEventListener('click', (event) => {
    if (!selectField.contains(event.target)) {
      closeSelect();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeSelect();
    }
  });
}

const troopData = {
  Harriera: {
    image: 'assets/TroopsHarriera.png',
    hp: 'HP 2600/2600',
    mp: 'MP 840/840',
    title: 'The Grove Archer',
    list: [
      'Special Ability: Nature Guard – Shields nearby allies with forest energy.',
      'Damage Type: Physical / Long Range',
      'Movement Speed: 285 (Fast)'
    ],
    desc: 'Description: "A calm ranger who protects the clan from the edge of the battlefield with clean, precise shots."'
  },
  Souta: {
    image: 'assets/TroopsSouta.png',
    hp: 'HP 2900/2900',
    mp: 'MP 880/880',
    title: 'The Brave Spellblade',
    list: [
      'Special Ability: Arc Burst – Releases charged magic through his sword.',
      'Damage Type: Magic / Single Target',
      'Movement Speed: 300 (Fast)'
    ],
    desc: 'Description: "A balanced fighter who blends courage, swordplay, and blue flame magic."'
  },
  Reyleight: {
    image: 'assets/TroopsReyleight.png',
    hp: 'HP 3400/3400',
    mp: 'MP 760/760',
    title: 'The Iron Knight',
    list: [
      'Special Ability: Guard Stance – Raises defense while holding the frontline.',
      'Damage Type: Physical / Close Range',
      'Movement Speed: 240 (Medium)'
    ],
    desc: 'Description: "A loyal swordsman built for direct combat, because apparently walking into danger is a career path."'
  },
  Airiiss: {
    image: 'assets/TroopsAiriiss.png',
    hp: 'HP 3200/3200',
    mp: 'MP 970/970',
    title: 'The Shadow',
    list: [
      'Special Ability: Iron Wall – Reduces incoming damage by 15%.',
      'Damage Type: Physical / Single Target',
      'Movement Speed: 350 (Ultra Fast)'
    ],
    desc: 'Description: "Strikes from the shadows with poisoned daggers. Her extreme speed makes it nearly impossible for enemies to track her movement."'
  },
  Ramond: {
    image: 'assets/TroopsRamond.png',
    hp: 'HP 2300/2300',
    mp: 'MP 920/920',
    title: 'The Winged Beast',
    list: [
      'Special Ability: Sky Pounce – Jumps into battle and disrupts enemies.',
      'Damage Type: Physical / Area Target',
      'Movement Speed: 320 (Very Fast)'
    ],
    desc: 'Description: "A small winged creature with more battlefield confidence than most functioning adults."'
  },
  Hikken: {
    image: 'assets/TroopsHikken.png',
    hp: 'HP 2800/2800',
    mp: 'MP 700/700',
    title: 'The Red Runner',
    list: [
      'Special Ability: Rally Dash – Charges forward and boosts attack momentum.',
      'Damage Type: Physical / Close Range',
      'Movement Speed: 315 (Very Fast)'
    ],
    desc: 'Description: "A cheerful frontliner who treats battle like a morning jog, which is probably medically concerning."'
  }
};

const troopCards = document.querySelectorAll('.troops-grid .troop-card');
const troopDetail = document.getElementById('troopDetail');
const detailClose = document.querySelector('.detail-close');

if (troopCards.length && troopDetail) {
  const detailImage = document.getElementById('detailImage');
  const detailName = document.getElementById('detailName');
  const detailHp = document.getElementById('detailHp');
  const detailMp = document.getElementById('detailMp');
  const detailTitle = document.getElementById('detailTitle');
  const detailList = document.getElementById('detailList');
  const detailDesc = document.getElementById('detailDesc');
  let closeTimer;
  let hoverTimer;

  const setDetail = (name) => {
    const troop = troopData[name];
    if (!troop) return;

    detailImage.src = troop.image;
    detailImage.alt = name;
    detailName.textContent = name;
    detailHp.textContent = troop.hp;
    detailMp.textContent = troop.mp;
    detailTitle.textContent = troop.title;
    detailDesc.textContent = troop.desc;
    detailList.innerHTML = '';

    troop.list.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      detailList.appendChild(li);
    });
  };

  const openDetail = (card) => {
    clearTimeout(closeTimer);
    troopCards.forEach((item) => item.classList.remove('preview-active'));
    card.classList.add('preview-active');
    setDetail(card.dataset.troop);
    troopDetail.classList.add('visible');
    troopDetail.setAttribute('aria-hidden', 'false');

    const rect = card.getBoundingClientRect();
    const popupWidth = Math.min(480, window.innerWidth - 16);
    let left = rect.left + rect.width / 2 - popupWidth / 2;
    const maxLeft = Math.max(8, window.innerWidth - popupWidth - 16);
    if (left < 8) left = 8;
    if (left > maxLeft) left = maxLeft;

    const top = rect.top + window.scrollY - rect.height * 0.4;

    troopDetail.style.left = left + 'px';
    troopDetail.style.top = top + 'px';
  };

  const closeDetail = () => {
    troopCards.forEach((item) => item.classList.remove('preview-active'));
    troopDetail.classList.remove('visible');
    troopDetail.setAttribute('aria-hidden', 'true');
  };

  troopCards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      hoverTimer = setTimeout(() => openDetail(card), 400);
    });
    card.addEventListener('focus', () => openDetail(card));
    card.addEventListener('click', () => openDetail(card));

    card.addEventListener('mouseleave', () => {
      clearTimeout(hoverTimer);
      closeTimer = setTimeout(() => {
        if (!troopDetail.matches(':hover')) {
          closeDetail();
        }
      }, 220);
    });
  });

  troopDetail.addEventListener('mouseenter', () => clearTimeout(closeTimer));
  troopDetail.addEventListener('mouseleave', closeDetail);

  if (detailClose) {
    detailClose.addEventListener('click', closeDetail);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDetail();
    }
  });
}

const forms = document.querySelectorAll('form[action="#"]');
forms.forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
  });
});
