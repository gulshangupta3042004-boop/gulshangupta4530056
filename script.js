// Gupta Gaming - JavaScript
// Mobile nav toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
if(hamburger){
  hamburger.addEventListener('click',()=>{
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    navMenu.style.flexDirection = 'column';
    navMenu.style.background = 'rgba(15,19,36,.98)';
    navMenu.style.position = 'absolute';
    navMenu.style.top = '70px';
    navMenu.style.right = '4%';
    navMenu.style.padding = '12px';
    navMenu.style.border = '1px solid rgba(255,255,255,.12)';
    navMenu.style.borderRadius = '12px';
  });
}

// Smooth scroll
typeof window !== 'undefined' && (window.scrollToSection = (id)=>{
  document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
});

// Modal handling
function openModal(id){document.getElementById(id).style.display='flex'}
function closeModal(id){document.getElementById(id).style.display='none'}
function switchModal(from,to){closeModal(from);openModal(to)}
window.openModal=openModal;window.closeModal=closeModal;window.switchModal=switchModal;

// Fake counters animation (to be replaced by backend values)
function animateCounter(el, target){
  let n=0;const step=Math.max(1,Math.floor(target/120));
  const t=setInterval(()=>{n+=step; if(n>=target){n=target;clearInterval(t)}; el.textContent=n.toLocaleString();},15);
}

// Load games and tournaments from backend endpoints
async function fetchJSON(url){
  const res = await fetch(url);
  if(!res.ok) throw new Error('Network error');
  return res.json();
}

async function init(){
  try{
    const stats = await fetchJSON('api/stats.php');
    animateCounter(document.getElementById('playersCount'), stats.players||1204);
    animateCounter(document.getElementById('gamesCount'), stats.games||24);
    animateCounter(document.getElementById('tournamentsCount'), stats.tournaments||6);
  }catch(e){
    animateCounter(document.getElementById('playersCount'), 1204);
    animateCounter(document.getElementById('gamesCount'), 24);
    animateCounter(document.getElementById('tournamentsCount'), 6);
  }

  // Games
  try{
    const games = await fetchJSON('api/games.php');
    renderGames(games);
  }catch(e){
    renderGames([
      {id:1,title:'Valor Knights',genre:'FPS',players:12450},
      {id:2,title:'Mythic Arena',genre:'MOBA',players:9820},
      {id:3,title:'Rally Rush',genre:'Racing',players:4530},
      {id:4,title:'Galaxy Tactics',genre:'Strategy',players:7200}
    ]);
  }

  // Tournaments
  try{
    const tournaments = await fetchJSON('api/tournaments.php');
    renderTournaments(tournaments);
  }catch(e){
    renderTournaments([
      {id:1,name:'Diwali Cup',prize:'₹50,000',game:'Valor Knights',slots:'128/256'},
      {id:2,name:'Mumbai Open',prize:'₹25,000',game:'Mythic Arena',slots:'64/128'}
    ]);
  }

  // Leaderboard default
  loadLeaderboard('weekly');
}

function renderGames(games){
  const grid = document.getElementById('gamesGrid');
  grid.innerHTML = games.map(g=>`
    <div class="card">
      <div class="card-banner"></div>
      <div class="card-body">
        <span class="badge">${g.genre}</span>
        <h3>${g.title}</h3>
        <p>${(g.players||0).toLocaleString()} players</p>
        <div class="card-actions">
          <button class="play-btn" onclick="alert('Launching ${g.title}...')"><i class="fas fa-play"></i> Play</button>
          <i class="fas fa-bookmark"></i>
        </div>
      </div>
    </div>`).join('');
}

function renderTournaments(t){
  const grid = document.getElementById('tournamentsGrid');
  grid.innerHTML = t.map(x=>`
    <div class="card">
      <div class="card-banner"></div>
      <div class="card-body">
        <span class="badge">${x.game}</span>
        <h3>${x.name}</h3>
        <p>Prize: ${x.prize} • Slots: ${x.slots}</p>
        <div class="card-actions">
          <button class="play-btn" onclick="alert('Registered for ${x.name}')"><i class="fas fa-trophy"></i> Register</button>
          <i class="fas fa-share-alt"></i>
        </div>
      </div>
    </div>`).join('');
}

async function loadLeaderboard(range){
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  document.querySelector(`.tab-btn[onclick*="${range}"]`).classList.add('active');
  try{
    const rows = await fetchJSON(`api/leaderboard.php?range=${range}`);
    renderLeaderboard(rows);
  }catch(e){
    const fallback = [
      {username:'ShadowX',score:15890},
      {username:'NovaPrime',score:14980},
      {username:'AceRider',score:13940},
      {username:'LunaByte',score:13220},
      {username:'BlazeIN',score:12750}
    ];
    renderLeaderboard(fallback);
  }
}
window.switchLeaderboard = loadLeaderboard;

function renderLeaderboard(rows){
  const list = document.getElementById('leaderboardList');
  list.innerHTML = rows.map((r,i)=>`
    <div class="leader-row">
      <div class="rank">#${i+1}</div>
      <div class="username"><i class="fas fa-user-astronaut"></i> ${r.username}</div>
      <div class="score">${r.score.toLocaleString()}</div>
    </div>`).join('');
}

// Contact form submission
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(contactForm));
  const res = await fetch('api/contact.php',{method:'POST',body:JSON.stringify(data)});
  if(res.ok){ alert('Message sent!'); contactForm.reset(); }
  else{ alert('Failed to send.'); }
});

// Auth forms
const loginForm = document.getElementById('loginForm');
loginForm?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(loginForm));
  const res = await fetch('api/login.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  const out = await res.json().catch(()=>({success:false}));
  alert(out.message|| (out.success?'Logged in':'Invalid credentials'));
  if(out.success) closeModal('loginModal');
});

const registerForm = document.getElementById('registerForm');
registerForm?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(registerForm));
  if(data.password !== data.confirmPassword){return alert('Passwords do not match');}
  const res = await fetch('api/register.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  const out = await res.json().catch(()=>({success:false}));
  alert(out.message|| (out.success?'Registered successfully':'Registration failed'));
  if(out.success) switchModal('registerModal','loginModal');
});

// Initialize
window.addEventListener('DOMContentLoaded', init);
