import { questions, assess, estimate } from './consulting-data.mjs';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const whatsapp = message => `https://wa.me/51991814543?text=${encodeURIComponent(`Hola Helton, me interesan tus servicios. ${message}`)}`;

// Disclosure selectors: all narratives remain readable without JavaScript.
for (const explorer of document.querySelectorAll('[data-explorer]')) {
  const controls = explorer.querySelector('.explorer-controls');
  const buttons = [...controls.querySelectorAll('button')];
  const panels = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
  function select(index) {
    buttons.forEach((button, i) => button.setAttribute('aria-expanded', String(i === index)));
    panels.forEach((panel, i) => { panel.hidden = i !== index; });
  }
  controls.hidden = false;
  select(0);
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => select(i));
    button.addEventListener('keydown', event => {
      const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      const index = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (i + (['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : -1) + buttons.length) % buttons.length;
      buttons[index].focus();
      select(index);
    });
  });
}

// Bounded pointer response, only for precise pointers and motion-enabled users.
const figure = document.querySelector('.system-figure');
if (figure) {
  const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  let frame;
  figure.addEventListener('pointermove', event => {
    if (!pointer.matches || reduced.matches || frame) return;
    frame = requestAnimationFrame(() => {
      const box = figure.getBoundingClientRect();
      figure.style.setProperty('--tilt-x', `${((event.clientY - box.top) / box.height - .5) * -5}deg`);
      figure.style.setProperty('--tilt-y', `${((event.clientX - box.left) / box.width - .5) * 5}deg`);
      frame = null;
    });
  });
  const reset = () => { figure.style.setProperty('--tilt-x', '0deg'); figure.style.setProperty('--tilt-y', '0deg'); };
  figure.addEventListener('pointerleave', reset);
  reduced.addEventListener('change', reset);
}
if ('IntersectionObserver' in window && !reduced.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: .08 });
  for (const heading of document.querySelectorAll('.section-heading')) { heading.classList.add('reveal'); observer.observe(heading); }
}

// Assessment state exists only in this module's memory. No storage or requests.
let answers = Array(questions.length).fill(null);
let current = 0;
const start = document.querySelector('#assessment-start');
const questionBox = document.querySelector('#assessment-question');
const resultBox = document.querySelector('#assessment-result');
start.hidden = false;
function renderQuestion() {
  const [area, text, options] = questions[current];
  questionBox.innerHTML = `<div class="question-progress"><span class="mono">${String(current + 1).padStart(2, '0')} / 07 · ${area}</span><progress max="7" value="${current + 1}" aria-label="Pregunta actual"></progress></div><fieldset><legend tabindex="-1">${text}</legend>${options.map((label, i) => `<label class="answer-option"><input type="radio" name="readiness" value="${i}" ${answers[current] === i ? 'checked' : ''}><span>${label}</span></label>`).join('')}</fieldset><div class="assessment-actions"><button type="button" class="button button-secondary" id="assessment-back" ${current === 0 ? 'disabled' : ''}>Anterior</button><button type="button" class="button button-primary" id="assessment-next" ${answers[current] === null ? 'disabled' : ''}>${current === 6 ? 'Ver orientación' : 'Siguiente'}</button><button type="button" class="text-link" id="assessment-reset">Reiniciar</button></div>`;
  questionBox.querySelector('legend').focus({ preventScroll: true });
  questionBox.querySelectorAll('input').forEach(input => input.addEventListener('change', () => {
    answers[current] = Number(input.value);
    questionBox.querySelector('#assessment-next').disabled = false;
  }));
  questionBox.querySelector('#assessment-back').addEventListener('click', () => { current--; renderQuestion(); });
  questionBox.querySelector('#assessment-next').addEventListener('click', () => {
    if (answers[current] === null) return;
    if (current < 6) { current++; renderQuestion(); } else showResult();
  });
  questionBox.querySelector('#assessment-reset').addEventListener('click', resetAssessment);
}
function resetAssessment() {
  answers = Array(questions.length).fill(null); current = 0;
  resultBox.hidden = true; resultBox.replaceChildren();
  questionBox.hidden = false; renderQuestion();
}
function showResult() {
  const result = assess(answers);
  questionBox.hidden = true;
  resultBox.hidden = false;
  resultBox.innerHTML = `<p class="eyebrow">ORIENTACIÓN DE MADUREZ</p><h4>${result.level}</h4><p>Índice orientativo: ${result.score} de 21. Describe tus respuestas; no certifica la preparación de la empresa.</p><h5>Áreas para explorar</h5><p>${result.priorities.length ? result.priorities.join(' · ') : 'Profundizar la medición y la mejora continua; validar la preparación de cada caso de uso.'}</p><h5>Servicios recomendados</h5><p>${result.recommendations.join(' · ')}</p><details><summary>Cómo se calcula esta orientación</summary><p>Cada respuesta suma de 0 a 3, con igual peso. De 0 a 7: Exploración; de 8 a 14: En desarrollo; de 15 a 21: Base estructurada. Las áreas con menos de 2 puntos sugieren temas para revisar. Es una regla editorial no validada científicamente. Un total alto no compensa riesgos de privacidad, gobierno o calidad de datos.</p></details><a class="button button-primary" href="${whatsapp('Quisiera una evaluación profesional después de explorar la autoevaluación orientativa. Prefiero conversar sobre mi contexto sin transmitir mis respuestas.')}">Solicitar evaluación profesional ↗</a><div class="assessment-actions"><button type="button" id="assessment-edit" class="button button-secondary">Revisar respuestas</button><button type="button" id="assessment-restart" class="text-link">Borrar y reiniciar</button></div>`;
  resultBox.querySelector('#assessment-edit').addEventListener('click', () => { resultBox.hidden = true; questionBox.hidden = false; current = 0; renderQuestion(); });
  resultBox.querySelector('#assessment-restart').addEventListener('click', resetAssessment);
  resultBox.focus({ preventScroll: true });
}
start.addEventListener('click', () => { start.parentElement.hidden = true; questionBox.hidden = false; renderQuestion(); });

// Calculator: validate finite values before calculating; no user values enter links.
const fields = [...document.querySelectorAll('[data-impact]')];
const format = new Intl.NumberFormat('es-PE', { maximumFractionDigits: 1 });
let statusTimer;
function updateImpact() {
  const error = document.querySelector('#calculator-error');
  const outputs = ['#impact-hours', '#impact-month', '#impact-year'].map(id => document.querySelector(id));
  const valid = fields.every(input => input.value.trim() !== '' && input.validity.valid);
  fields.forEach(input => input.setAttribute('aria-invalid', String(!input.validity.valid || !input.value.trim())));
  let result;
  try { if (!valid) throw new RangeError(); result = estimate(Object.fromEntries(fields.map(input => [input.dataset.impact, Number(input.value)]))); }
  catch {
    outputs.forEach(output => { output.value = '—'; });
    error.textContent = 'Introduce valores válidos dentro de los límites. Trabajadores: 1–100 000; horas: 0–168; costo: 0–1 000 000; reducción: 0–100 %.';
    document.querySelector('.capacity-bar span').style.width = '0%';
    clearTimeout(statusTimer); return;
  }
  error.textContent = '';
  [result.monthlyHours, result.monthlyValue, result.annualValue].forEach((value, i) => { outputs[i].value = format.format(value); });
  document.querySelector('.capacity-bar span').style.width = `${Number(document.querySelector('#reduction').value)}%`;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { document.querySelector('#impact-status').textContent = `Estimación actualizada: ${format.format(result.monthlyHours)} horas mensuales, valor de capacidad de ${format.format(result.monthlyValue)} soles al mes y ${format.format(result.annualValue)} soles al año.`; }, 400);
}
fields.forEach(input => input.addEventListener('input', updateImpact));
updateImpact();
