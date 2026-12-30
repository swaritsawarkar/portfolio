import { airframe } from './airframe.js';

const events = [
  {
    title: 'National Robotics League',
    result: 'National champions · Team captain',
    note: 'I captained DaVinci 027 in Mumbai. In the Hyperdrive final, we joined forces with teams 001 and 103 to score 145 points and win the national title.',
    photos: [
      ['nrl-team', 'DaVinci 027 and the other teams on the field after the Hyperdrive final'],
      ['nrl-field', 'Two robots lined up on the competition field'],
      ['nrl-flag', 'The DaVinci flag in front of the National Robotics League stage'],
    ],
  },
  {
    title: 'TechnoXian Nationals',
    result: 'Qualified for internationals',
    note: 'In Line Follower, my robot had to read the black line and take every turn on its own.',
    photos: [
      ['technoxian-track', 'The line follower negotiating a bend on the white course'],
      ['technoxian-trophy', 'Gold trophy from TechnoXian Nationals'],
    ],
  },
  {
    title: 'WSRO Nationals',
    result: 'Qualified for internationals',
    note: 'I finished in the top eight in Junior Drone at the World STEM and Robotics Olympiad.',
    photos: [['wsro-drone', 'Drone, spare props, radio and certificates at WSRO Nationals']],
  },
  {
    title: 'MU20 Hackathon',
    result: '1st place · ₹35,000 team prize',
    note: 'Our team won the Hackathon Challenge at the MU20 Opportunity Summit with STRIKEOUT. We built a Windows 98-style desktop that helps people collect evidence and draft a cybercrime complaint.',
    photos: [['mu20-team', 'Our team with the trophies and ₹35,000 cheque at the MU20 Opportunity Summit']],
  },
  {
    title: 'Senior Bal Vigyan',
    result: 'Overall excellence · Computer Science',
    note: 'We received the Award for Overall Excellence in Computer Science at the Indore Sahodaya interschool competition, Cluster II.',
    photos: [['bal-vigyan', 'Our Senior Bal Vigyan award and two certificates from the 2026–27 competition']],
  },
];

const url = file => import.meta.env.BASE_URL + 'photos/2026/' + file + '.webp';
export const season = `
  <div class="season-grid">
    ${events.map(({ title, result, note, photos }) => `
      <article class="event">
        <div class="event-shots shots-${photos.length}" data-part="media">
          ${photos.map(([file, alt]) => `
            <button type="button" class="event-shot" data-shot="${file}" aria-haspopup="dialog" aria-label="Enlarge photo: ${alt}">
              <img src="${url(file)}" alt="${alt}" loading="lazy" decoding="async">
            </button>`).join('')}
        </div>
        <div class="event-copy" data-part="copy">
          <p class="race-label">${result}</p>
          <h3>${title}</h3>
          <p>${note}</p>
        </div>
      </article>`).join('')}
  </div>
  <dialog class="event-viewer" aria-labelledby="shot-caption">
    <form method="dialog"><button aria-label="Close photo" autofocus>Close ×</button></form>
    <img alt="">
    <div class="shot-nav"><button type="button" aria-label="Previous event photo">←</button>
      <p id="shot-caption" aria-live="polite"><span></span><span></span></p>
      <button type="button" aria-label="Next event photo">→</button></div>
  </dialog>`;

export function mountSeason(root) {
  const viewer = root.querySelector('.event-viewer');
  const image = viewer.querySelector('img');
  const [position, caption] = viewer.querySelectorAll('#shot-caption span');
  const [back, next] = viewer.querySelectorAll('.shot-nav button');
  const shots = [...root.querySelectorAll('[data-shot]')];
  let current = 0;
  function show(index) {
    current = (index + shots.length) % shots.length;
    const shot = shots[current];
    image.src = url(shot.dataset.shot);
    image.alt = shot.querySelector('img').alt;
    position.textContent = (current + 1) + ' / ' + shots.length + ' · ' + shot.closest('article').querySelector('h3').textContent;
    caption.textContent = image.alt;
  }
  shots.forEach((shot, index) => shot.addEventListener('click', () => {
    show(index);
    viewer.showModal();
  }));
  back.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}

const kit = [
  ['Airframe & motors', [
    ['Frame', 'BETAFPV Air75 II · 75 mm wheelbase, Air II canopy and motor screws'],
    ['Motors', '4 × BETAFPV Racing 0802 · 25,000 KV, 3-pin JST 1.25 plugs'],
    ['Props', 'Gemfan 1614 · 40 mm, three blades'],
    ['Power lead', 'BT2.0 U-shaped battery pigtail'],
  ]],
  ['Flight electronics', [
    ['Controller', 'BETAFPV Matrix 1S 5IN1 II · flight controller with 12 A ESCs'],
    ['Receiver', 'Onboard 2.4 GHz serial ExpressLRS'],
    ['Video', '5.8 GHz analog transmitter · 25 to 400 mW, stock linear antenna'],
    ['Camera', 'BETAFPV C03 on the original Racing build'],
  ]],
  ['Radio & goggles', [
    ['Radio', 'RadioMaster Pocket ELRS · 2.4 GHz, powered by two 18650 cells'],
    ['Goggles', 'Eachine EV800D · analog diversity with DVR'],
    ['Antennas', 'Osprey HD 5.8 GHz LHCP stubbies and a FuriousFPV Poker Chip LHCP directional patch'],
    ['Adapters', '90° SMA elbow and RP-SMA to SMA adapter'],
  ]],
  ['Power & field kit', [
    ['Packs', 'Six BETAFPV LAVA II 1S packs · 480 and 580 mAh, BT2.0'],
    ['Charging', 'Six-port 1S charger and LiPo bags'],
    ['Accessories', 'iFlight neck strap, 3D-printed gimbal guard, stick covers, battery holder and covers'],
    ['Simulator', 'Uncrashed · Air75 II practice setup'],
  ]],
  ['Rebuild & spares', [
    ['Electronics', 'Matrix 1S 5IN1 II with motor plugs and a BETAFPV Air Camera in 16:9'],
    ['Motor options', '0802 Racing at 25,000 KV and a separate set of four 0802 Freestyle motors at 22,000 KV'],
    ['Other spares', '3 × T-Motor M0803 II · 25,000 KV, separate from the 0802 build'],
    ['Airframe', 'Spare Air75 II frame, canopy, screws and Gemfan 1610 two-blade props'],
    ['Video antenna', 'GEPRC Momoda2 · 5.8 GHz LHCP, 110 mm with U.FL'],
  ]],
];

export const flightDeck = `
  <div class="flight-grid">
    <figure class="flight-plate" data-part="media">
      <div class="plate-meta"><span>BETAFPV</span><span>Racing edition</span></div>
      <h3>Air75 II</h3>
      ${airframe}
      <figcaption class="plate-meta"><span>75 mm</span><span>1S</span><span>5.8 GHz analog</span></figcaption>
    </figure>
    <div class="flight-kit">
      <p class="flight-story" data-part="copy">Through my goggles, a doorway becomes a race gate. I’m working on keeping the Air75 II at the same height as I bank through a turn.</p>
      <div class="flight-links" data-part="copy">
        <p><strong>Control · 2.4 GHz</strong> My RadioMaster Pocket sends stick inputs to the ExpressLRS receiver. The flight controller uses the gyro to track the turn and tells four electronic speed controllers to adjust the motors.</p>
        <p><strong>Video · 5.8 GHz</strong> The camera feeds an analog transmitter. My EV800D goggles pick up that signal, so I see the next gate from the drone’s point of view.</p>
      </div>
      ${kit.map(([title, parts], i) => `
        <details ${i === 0 ? 'open' : ''}>
          <summary data-part="copy"><span class="part-number">0${i + 1}</span>${title}</summary>
          <dl>${parts.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl>
        </details>`).join('')}
    </div>
  </div>`;
