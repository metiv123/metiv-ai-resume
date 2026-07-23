const gate = document.getElementById('gate');
const lazy = document.getElementById('lazy');
const game = document.getElementById('game');
const caseStudy = document.getElementById('case');
const assets = document.getElementById('assets');
const unlock = document.getElementById('unlock');
const challenge = document.getElementById('challenge');
const progressBar = document.getElementById('progressBar');
let step = 0;

const challenges = [
  {
    title: 'Room 1: Translate the AI magic',
    copy: 'A non-technical customer says: “AI sounds impressive, but I do not understand what it can actually do for my business.” What is the strongest response?',
    options: [
      ['Explain model architecture, tokens, embeddings, and inference latency.', false, 'Too technical. Smart companies need people who can simplify without making users feel small.'],
      ['Ask about their daily repetitive work, then show one small workflow AI can improve this week.', true, 'Exactly. Adoption starts with a real human workflow, not with jargon.'],
      ['Tell them AI will replace most of their staff soon.', false, 'Fear creates resistance. Metiv’s direction is practical adoption, not panic.']
    ]
  },
  {
    title: 'Room 2: Choose the safer automation path',
    copy: 'You are designing phone automation. Which approach shows better product judgment?',
    options: [
      ['Bypass lock screens and hidden app protections to prove the automation is powerful.', false, 'Power without boundaries is not product maturity. It is risk.'],
      ['Use explicit permissions, user-controlled toggles, tokens, and clear safety boundaries.', true, 'Correct. Useful automation must earn trust.'],
      ['Send commands without audit logs because speed matters most.', false, 'Speed matters, but traceability matters too when users and platforms are involved.']
    ]
  },
  {
    title: 'Room 3: Turn creativity into a product signal',
    copy: 'A family wants a simple way to know an elderly parent is okay each morning. What is the best MVP?',
    options: [
      ['A complex AI assistant with long conversations, predictions, and medical recommendations.', false, 'Too heavy and risky for a first trust-building product.'],
      ['A gentle daily WhatsApp check-in with one clear response and a family alert only when there is no answer.', true, 'That is the product instinct: simple, useful, low-friction, and human.'],
      ['A dashboard full of metrics before testing whether the user wants the flow.', false, 'Dashboards should support real behavior, not replace it.']
    ]
  }
];

function hideAll(){ [gate,lazy,game,caseStudy,assets,unlock].forEach(el => el.classList.add('hidden')); }
function backHome(){ hideAll(); gate.classList.remove('hidden'); step = 0; }
function showLazy(){ hideAll(); lazy.classList.remove('hidden'); }
function showCaseStudy(e){ if(e) e.preventDefault(); hideAll(); caseStudy.classList.remove('hidden'); }
function showAssets(e){ if(e) e.preventDefault(); hideAll(); assets.classList.remove('hidden'); }
function startGame(){ hideAll(); game.classList.remove('hidden'); step = 0; renderChallenge(); }

function renderChallenge(){
  const c = challenges[step];
  progressBar.style.width = `${(step / challenges.length) * 100}%`;
  challenge.innerHTML = `
    <h2 class="challenge-title">${c.title}</h2>
    <p class="challenge-copy">${c.copy}</p>
    <div class="options">
      ${c.options.map((o, i) => `<button class="option" onclick="answer(${i})">${o[0]}</button>`).join('')}
    </div>
    <div id="feedback"></div>
  `;
}

function answer(i){
  const [text, ok, feedback] = challenges[step].options[i];
  const box = document.getElementById('feedback');
  box.className = ok ? 'feedback' : 'feedback bad';
  box.textContent = feedback;
  if(ok){
    setTimeout(() => {
      step++;
      if(step >= challenges.length){
        progressBar.style.width = '100%';
        hideAll();
        unlock.classList.remove('hidden');
      } else {
        renderChallenge();
      }
    }, 950);
  }
}
