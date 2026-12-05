const events = [
  {
    id: 'anexion-texas', date: '29 de diciembre de 1845', shortDate: '29 DIC 1845', era: 'Cuaderno I · Expansión y guerra', title: 'Anexión de Texas', timeline: 'Anexión de Texas',
    summary: 'El Congreso estadounidense autorizó la anexión en marzo de 1845 y el 29 de diciembre Texas fue admitido como estado. No fue una independencia: la República texana se había separado de México en 1836.',
    people: 'James K. Polk, presidente de EE. UU.; Anson Jones, último presidente de Texas.',
    consequence: 'Texas quedó integrado a la Unión; el traspaso formal del gobierno llegó el 19 de febrero de 1846. Fue el primer eslabón de la expansión que condujo a la guerra con México.',
    image: 'assets/images/texas_1844.jpg', alt: 'Documento del Senado de Estados Unidos sobre el tratado de anexión de Texas, 1844.', caption: 'Documento del Senado de EE. UU. sobre el tratado de anexión de Texas, 1844. Archivo público.',
    note: 'Matiz importante: Texas se separó de México en 1836; en 1845 fue admitido como estado de Estados Unidos.',
    sources: [['Cámara de Representantes de EE. UU.', 'https://history.house.gov/Records-and-Research/Listing/lfp_015/'], ['Texas State Library', 'https://www.tsl.texas.gov/treasures/earlystate/annex-01.html']]
  },
  {
    id: 'guerra-mexico-eeuu', date: '13 de mayo de 1846', shortDate: '13 MAY 1846', era: 'Cuaderno I · Expansión y guerra', title: 'Inicio de la Guerra México-Estados Unidos', timeline: 'Inicio de la Guerra México-Estados Unidos',
    summary: 'A petición del presidente James K. Polk, el Congreso estadounidense declaró la guerra a México. Antes ya había ocurrido un choque armado, el 25 de abril, en la franja disputada entre los ríos Nueces y Bravo.',
    people: 'James K. Polk, presidente de EE. UU.; el Congreso estadounidense, que aprobó la resolución.',
    consequence: 'La resolución autorizó al presidente a emplear el ejército y hasta 50 000 voluntarios. La fecha distingue la declaración formal en Washington de los combates previos en la frontera.',
    image: 'assets/images/guerra_1846.jpg', alt: 'Proyecto de declaración de guerra con anotaciones manuscritas, 1846.', caption: 'Proyecto de declaración de guerra con enmiendas manuscritas, 1846. Senado de EE. UU.',
    note: 'La declaración formal fue el 13 de mayo; el choque armado en la frontera disputada ocurrió antes, el 25 de abril.',
    sources: [['Senado de EE. UU.', 'https://www.senate.gov/about/powers-procedures/declarations-of-war/mexico.htm'], ['Archivos Nacionales de EE. UU.', 'https://www.archives.gov/education/lessons/lincoln-resolutions']]
  },
  {
    id: 'chapultepec', date: '13 de septiembre de 1847', shortDate: '13 SEP 1847', era: 'Cuaderno I · Expansión y guerra', title: 'Batalla de Chapultepec', timeline: 'Batalla de Chapultepec',
    summary: 'Tras bombardear el castillo el día 12, las fuerzas de Winfield Scott asaltaron la posición defendida por tropas mexicanas, el Batallón de San Blas y cadetes del Colegio Militar.',
    people: 'Nicolás Bravo y Felipe Santiago Xicoténcatl; del otro lado, Winfield Scott.',
    consequence: 'La caída abrió la ruta hacia la capital, ocupada poco después. Es símbolo de la defensa de la ciudad; el salto de Juan Escutia con la bandera pertenece a la tradición y carece de prueba documental concluyente.',
    image: 'assets/images/chapultepec_1847.jpg', alt: 'Litografía histórica del asalto al castillo de Chapultepec.', caption: 'The Storming of Chapultepec, 13 de septiembre de 1847. Litografía de 1848, Smithsonian.',
    note: 'La escena del salto de Escutia con la bandera es tradición, no un hecho respaldado por prueba documental concluyente.',
    sources: [['INAH', 'https://inah.gob.mx/foto-del-dia/13-de-septiembre-de-1847'], ['Smithsonian', 'https://www.si.edu/object/storming-chapultepec:namah_324912']]
  },
  {
    id: 'guadalupe-hidalgo', date: '2 de febrero de 1848 · firmado', shortDate: '2 FEB 1848', era: 'Cuaderno II · Frontera y soberanía', title: 'Tratado de Guadalupe Hidalgo', timeline: 'Tratado de Guadalupe Hidalgo',
    summary: 'El tratado puso fin a la guerra: México reconoció el Río Bravo como frontera con Texas y cedió Alta California y Nuevo México. Se fijó una compensación de 15 millones de dólares.',
    people: 'Nicolás P. Trist por EE. UU.; Bernardo Couto y Luis Gonzaga Cuevas por México.',
    consequence: 'Una nueva frontera redefinió la soberanía de ambos países. Con cambios posteriores, el tratado sigue siendo la base del arreglo limítrofe entre México y Estados Unidos.',
    image: 'assets/images/frontera_1853.jpg', alt: 'Mapa de la frontera levantado por la comisión de límites en 1853.', caption: 'Mapa de la frontera levantado por la comisión de límites, 1853. Archivos Nacionales de EE. UU.',
    note: 'Firma: 2 de febrero de 1848. Entrada en vigor: 30 de mayo de 1848, tras el canje de ratificaciones.',
    sources: [['Archivos Nacionales de EE. UU.', 'https://www.archives.gov/milestone-documents/treaty-of-guadalupe-hidalgo'], ['INEHRM', 'https://www.gob.mx/cultura/prensa/analizan-en-el-inehrm-el-tratado-guadalupe-hidalgo']]
  },
  {
    id: 'suspension-deuda', date: '17 de julio de 1861', shortDate: '17 JUL 1861', era: 'Cuaderno III · Intervención e imperio', title: 'Suspensión del pago de la deuda externa', timeline: 'Suspensión del pago de la deuda externa',
    summary: 'En plena crisis hacendaria tras la Guerra de Reforma, el Congreso aprobó y Benito Juárez promulgó una ley que suspendió por dos años todos los pagos, incluidos los de la deuda externa.',
    people: 'Benito Juárez y el Congreso de la Unión.',
    consequence: 'Francia e Inglaterra protestaron y, el 31 de octubre, firmaron con España la Convención de Londres para cobrar por la fuerza. La moratoria fue el detonante diplomático de la intervención.',
    image: 'assets/images/juarez.jpg', alt: 'Retrato fotográfico de Benito Juárez en el siglo XIX.', caption: 'Benito Juárez, retrato fotográfico del siglo XIX. Imagen de dominio público.',
    note: 'No fue una cancelación de la deuda, sino una moratoria de dos años decretada durante una crisis fiscal.',
    sources: [['Patricia Galeana, UNAM', 'https://archivos.juridicas.unam.mx/www/bjv/libros/6/2731/6.pdf'], ['SEDENA', 'https://www.gob.mx/defensa/documentos/la-intervencion-francesa']]
  },
  {
    id: 'cinco-de-mayo', date: '5 de mayo de 1862', shortDate: '5 MAY 1862', era: 'Cuaderno III · Intervención e imperio', title: 'Batalla del 5 de Mayo', timeline: 'Batalla del 5 de Mayo',
    summary: 'El Ejército de Oriente, al mando de Ignacio Zaragoza, rechazó en Puebla los ataques del ejército francés del conde de Lorencez, que buscaba tomar los fuertes de Loreto y Guadalupe.',
    people: 'Ignacio Zaragoza y el conde de Lorencez.',
    consequence: 'Los franceses se retiraron del campo, pero la campaña continuó y tomaron Puebla en 1863. La fecha se volvió emblema de resistencia y soberanía, aunque no fue una victoria decisiva que terminara la intervención.',
    image: 'assets/images/puebla_1862.jpg', alt: 'Óleo que representa la batalla de Puebla del 5 de mayo de 1862.', caption: 'Batalla del 5 de mayo de 1862, óleo de José Cusachs, 1903. Museo Nacional de Historia, INAH.',
    note: 'Esta pintura es una recreación de 1903, no una imagen contemporánea al combate. La victoria no terminó la intervención francesa.',
    sources: [['SEDENA', 'https://www.gob.mx/defensa/documentos/5-de-mayo-de-1862-batalla-de-puebla'], ['UNAM Global', 'https://unamglobal.unam.mx/global_revista/la-batalla-de-puebla-defensa-de-la-soberania-mexicana/']]
  },
  {
    id: 'maximiliano', date: '28 de mayo de 1864 · llegada a Veracruz', shortDate: '28 MAY 1864', era: 'Cuaderno III · Intervención e imperio', title: 'Llegada de Maximiliano', timeline: 'Llegada de Maximiliano',
    summary: 'Maximiliano de Habsburgo y Carlota desembarcaron en Veracruz. Habían aceptado la corona el 10 de abril; el 12 de junio entraron en la Ciudad de México.',
    people: 'Maximiliano de Habsburgo y Carlota de Bélgica, sostenidos por Napoleón III.',
    consequence: 'Se instaló el Segundo Imperio (1864–1867), sostenido por tropas francesas y en guerra con la República. La fecha de la ficha corresponde al desembarco en el puerto, no a su entrada en la capital.',
    image: 'assets/images/maximiliano_1864.jpg', alt: 'Grabado en madera de un periódico francés contemporáneo que representa la llegada de Maximiliano y Carlota a Veracruz.', caption: 'Grabado contemporáneo de la llegada a Veracruz. Granger lo fecha el 29 de mayo; el INAH registra la llegada el 28.',
    note: 'Tres fechas: aceptaron la corona el 10 de abril; el INAH registra el desembarco en Veracruz el 28 de mayo; entraron en la capital el 12 de junio. El catálogo del grabado consultado da la fecha de 29 de mayo.',
    sources: [['INAH', 'https://www.inah.gob.mx/boletines/reflexionaran-en-torno-al-segundo-imperio-a-160-anos-de-la-llegada-de-maximiliano-de-habsburgo-a-mexico'], ['Grabado (Granger)', 'https://www.grangeracademic.com/media/0013514'], ['UNAM', 'https://moderna.historicas.unam.mx/index.php/ehm/article/download/68932/60759']]
  },
  {
    id: 'restauracion-republica', date: '15 de julio de 1867', shortDate: '15 JUL 1867', era: 'Cuaderno IV · República restaurada', title: 'Restauración de la República', timeline: 'Restauración de la República',
    summary: 'Derrotado el Segundo Imperio, Juárez ocupó la capital y publicó un manifiesto: el gobierno volvía con la Constitución y las mismas leyes, y llamó al pueblo a elegir autoridades.',
    people: 'Benito Juárez y el gobierno republicano itinerante.',
    consequence: 'El gobierno reinstaló su residencia en la Ciudad de México y reanudó la vida constitucional; la pacificación no fue inmediata. Simbolizó la victoria republicana.',
    image: 'assets/images/plano_1867.jpg', alt: 'Plano histórico de la Ciudad de México de 1867.', caption: 'Plano de la Ciudad de México, 1867. Archivo cartográfico histórico.',
    note: 'El regreso del gobierno constitucional simbolizó el triunfo republicano, pero la pacificación del país no fue inmediata.',
    sources: [['Manifiesto de Juárez, 1867', 'https://archivos.juridicas.unam.mx/www/bjv/libros/12/5625/40.pdf'], ['SIAP', 'https://www.gob.mx/agricultura%7Cdgsiap/articulos/entrada-triunfal-de-benito-juarez-a-la-ciudad-de-mexico']]
  }
];

const byId = new Map(events.map((event, index) => [event.id, index]));
const list = document.getElementById('timelineList');
const spread = document.getElementById('bookSpread');
const audio = document.getElementById('pageSound');
const toggleSound = document.getElementById('soundToggle');
const soundLabel = document.getElementById('soundToggleLabel');
const audioStatus = document.getElementById('audioStatus');
let currentIndex = 0;
let isTurning = false;
let soundEnabled = false;
let audioAvailable = false;

const setText = (id, value) => { document.getElementById(id).textContent = value; };

function renderTimeline() {
  list.innerHTML = events.map((event, index) => `
    <li>
      <a class="timeline-stop" href="#evento/${event.id}" data-event-id="${event.id}" aria-current="${index === currentIndex ? 'step' : 'false'}">
        <span class="timeline-dot" aria-hidden="true"></span>
        <span class="timeline-year">${event.shortDate}</span>
        <span class="timeline-name">${event.timeline}</span>
      </a>
    </li>`).join('');
}

function renderEvent(index, updateAddress = true) {
  const event = events[index];
  currentIndex = index;
  const img = document.getElementById('eventImage');
  img.src = event.image;
  img.alt = event.alt;
  setText('imageCaption', event.caption);
  setText('eventEra', event.era);
  setText('eventNumber', `${String(index + 1).padStart(2, '0')} / 08`);
  setText('eventDate', event.date);
  setText('eventTitle', event.title);
  setText('eventSummary', event.summary);
  setText('eventPeople', event.people);
  setText('eventConsequence', event.consequence);
  const note = document.getElementById('eventNote');
  note.textContent = event.note || '';
  note.hidden = !event.note;
  const sourceHolder = document.getElementById('eventSources');
  sourceHolder.replaceChildren(...event.sources.map(([name, url]) => {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = name;
    return a;
  }));
  document.getElementById('previousEvent').disabled = index === 0;
  document.getElementById('nextEvent').disabled = index === events.length - 1;
  setText('progressLabel', `Página ${index + 1} de ${events.length}`);
  document.getElementById('progressFill').style.width = `${((index + 1) / events.length) * 100}%`;
  document.querySelectorAll('.timeline-stop').forEach((link, itemIndex) => {
    link.setAttribute('aria-current', itemIndex === index ? 'step' : 'false');
  });
  if (updateAddress) history.pushState({ event: event.id }, '', `#evento/${event.id}`);
}

function playPageSound() {
  if (!soundEnabled || !audioAvailable) return;
  audio.currentTime = 0;
  audio.play().catch(() => {
    audioStatus.textContent = 'El navegador bloqueó la reproducción; vuelve a activar el sonido.';
  });
}

function openEvent(index, direction = index > currentIndex ? 1 : -1, updateAddress = true) {
  if (!Number.isInteger(index) || index < 0 || index >= events.length || index === currentIndex || isTurning) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    renderEvent(index, updateAddress);
    playPageSound();
    document.getElementById('readingTitle').focus?.();
    return;
  }
  isTurning = true;
  spread.classList.add(direction > 0 ? 'turn-next' : 'turn-prev');
  playPageSound();
  window.setTimeout(() => renderEvent(index, updateAddress), 260);
  window.setTimeout(() => {
    spread.classList.remove('turn-next', 'turn-prev');
    isTurning = false;
  }, 760);
}

function parseHash() {
  const match = location.hash.match(/^#evento\/(.+)$/);
  if (!match) return;
  const index = byId.get(decodeURIComponent(match[1]));
  if (index !== undefined && index !== currentIndex) openEvent(index, index > currentIndex ? 1 : -1, false);
}

list.addEventListener('click', (event) => {
  const link = event.target.closest('[data-event-id]');
  if (!link) return;
  event.preventDefault();
  const index = byId.get(link.dataset.eventId);
  openEvent(index, index > currentIndex ? 1 : -1);
  document.getElementById('readingTitle').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.getElementById('previousEvent').addEventListener('click', () => openEvent(currentIndex - 1, -1));
document.getElementById('nextEvent').addEventListener('click', () => openEvent(currentIndex + 1, 1));
document.querySelector('.return-link').addEventListener('click', (event) => {
  event.preventDefault();
  history.pushState({ section: 'cronologia' }, '', '#cronologia');
  document.getElementById('cronologia').scrollIntoView({ behavior: 'smooth' });
});
window.addEventListener('popstate', parseHash);
window.addEventListener('hashchange', parseHash);

function updateAudioAvailability(available) {
  audioAvailable = available;
  toggleSound.disabled = !available;
  if (available) {
    toggleSound.setAttribute('aria-pressed', String(soundEnabled));
    soundLabel.textContent = soundEnabled ? 'Audio activado' : 'Audio apagado';
    audioStatus.textContent = 'Sonido de pasar hojas disponible. Actívalo si quieres oírlo al cambiar de página.';
  } else {
    soundEnabled = false;
    soundLabel.textContent = 'Audio pendiente';
    audioStatus.textContent = 'No hay un archivo de sonido válido. Vuelve a adjuntar un MP3 o WAV legible.';
  }
}

audio.addEventListener('canplaythrough', () => updateAudioAvailability(true), { once: true });
audio.addEventListener('loadeddata', () => updateAudioAvailability(true), { once: true });
audio.addEventListener('error', () => updateAudioAvailability(false), { once: true });
audio.addEventListener('ended', () => { audio.currentTime = 0; });
try { soundEnabled = localStorage.getItem('soundEnabled') === 'true'; } catch { soundEnabled = false; }
if (audio.error) updateAudioAvailability(false);
else if (audio.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) updateAudioAvailability(true);

toggleSound.addEventListener('click', () => {
  if (!audioAvailable) return;
  soundEnabled = !soundEnabled;
  toggleSound.setAttribute('aria-pressed', String(soundEnabled));
  soundLabel.textContent = soundEnabled ? 'Audio activado' : 'Audio apagado';
  audioStatus.textContent = soundEnabled ? 'El sonido se oirá al pasar una página.' : 'Sonido desactivado.';
  try { localStorage.setItem('soundEnabled', String(soundEnabled)); } catch { /* almacenamiento opcional */ }
});

renderTimeline();
renderEvent(0, false);
parseHash();
