(function () {
  "use strict";

  // ----- Router -----
  const routes = {
    "/": renderHome,
    "/metamizol": renderMetamizol,
  };

  function navigate() {
    let hash = location.hash.replace(/^#/, "") || "/";
    let [path, query] = hash.split("?");
    const params = new URLSearchParams(query);

    // Permitir rotas como #/metamizol?episode=2
    const render = routes[path] || renderNotFound;

    setActiveNav(path);
    if (path === "/metamizol") {
      const episode = parseInt(params.get("episode")) || 1;
      render(episode);
    } else {
      render();
    }
  }

  function setActiveNav(path) {
    const links = document.querySelectorAll(".nav-link");
    links.forEach((link) => {
      const href = link.getAttribute("href") || "";
      const target = href.replace(/^#/, "");
      if (target === path) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  // ----- Renderers -----
  function renderHome() {
    const root = document.getElementById("app-root");
    if (!root) return;
    root.innerHTML = "";

    const container = document.createElement("div");
    container.className = "home-container";

    container.innerHTML = `
      <div class="home-top">
        <h1>Bem vindo ao Toxtalk</h1>
        <p>Explore os riscos e curiosidades sobre substâncias ativas de forma simples e acessível.</p>
      </div>

      <div class="home-bottom">
        <div class="info-card card1">
          <div class="card-header">
            <svg class="card-icon" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <h2>Podcasts</h2>
          </div>
          <p>Ouça os capítulos sobre o Metamizol e descubra os efeitos, usos e riscos desta substância.</p>
          <a href="#/metamizol?episode=1" class="btn-dashboard">Aceder</a>
        </div>

        <div class="info-card card2">
          <div class="card-header">
            <svg class="card-icon" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <h2>Substância em Destaque</h2>
          </div>
          <p>Esta semana: <strong>Metamizol</strong> — um analgésico potente, mas controverso. Saiba mais sobre os seus riscos.</p>
          <a href="#/metamizol?episode=1" class="btn-dashboard">Saber mais</a>
        </div>

        <div class="info-card card3">
          <div class="card-header">
            <svg class="card-icon" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-6h2v6zm0-8h-2V7h2v4z"/>
            </svg>
            <h2>Curiosidades</h2>
          </div>
          <p>Sabia que o Metamizol é proibido em vários países devido ao risco de agranulocitose?</p>
          <a href="#/metamizol?episode=1" class="btn-dashboard">Descobrir</a>
        </div>
      </div>
    `;

    root.appendChild(container);
  }

  // 🔧 Alteração principal: renderMetamizol agora aceita o episódio como argumento
  function renderMetamizol(episode = 1) {
    const root = document.getElementById("app-root");
    if (!root) return;
    root.innerHTML = "";

    const container = document.createElement("div");
    container.className = "metamizol-container";

    const currentEpisode = episode;

    container.innerHTML = `
      <div class="episode-selector-container">
        <div class="episode-selector">
          <span class="episode-label">Episódio</span>
          <div class="episode-dropdown">
            <button class="episode-button" id="episode-button">
              <span id="current-episode-text">${getEpisodeTitle(currentEpisode)}</span>
              <svg class="episode-arrow" viewBox="0 0 24 24">
                <path d="M7 10l5 5 5-5z"/>
              </svg>
            </button>
            <div class="episode-menu" id="episode-menu">
              <button class="episode-item" data-episode="1">Episódio 1: Introdução ao metamizol</button>
              <button class="episode-item" data-episode="2">Episódio 2: Perfil toxicológico do metamizol e risco de agranulocitose</button>
              <button class="episode-item" data-episode="3">Episódio 3: Metamizol: Sinais de alarme</button>
              <button class="episode-item" data-episode="4">Episódio 4: Uso Racional do metamizol: Segurança e Prevenção</button>
            </div>
          </div>
        </div>
      </div>

      <div class="audio-player-container">
        <div class="audio-player">
          <div class="player-header">
            <div class="player-info">
              <h3 id="player-title">${getEpisodeTitle(currentEpisode)}</h3>
              <p id="player-duration">Duração: ${getEpisodeDuration(currentEpisode)}</p>
            </div>
            <button class="play-button" id="play-button">
              <svg class="play-icon" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </button>
          </div>

          <div class="player-controls">
            <span class="time-display" id="current-time">0:00</span>
            <div class="progress-container">
              <div class="progress-bar" id="progress-bar">
                <div class="progress-fill" id="progress-fill"></div>
                <div class="progress-handle" id="progress-handle"></div>
              </div>
            </div>
            <span class="time-display" id="total-time">${getEpisodeDuration(currentEpisode)}</span>
          </div>

          <div class="player-footer">
            <div class="volume-control">
              <svg class="volume-icon" viewBox="0 0 24 24">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
              </svg>
              <input type="range" class="volume-slider" id="volume-slider" min="0" max="100" value="70">
            </div>
            <div class="playback-speed">
              <select class="speed-select" id="speed-select">
                <option value="0.5">0.5x</option>
                <option value="0.75">0.75x</option>
                <option value="1" selected>1x</option>
                <option value="1.25">1.25x</option>
                <option value="1.5">1.5x</option>
                <option value="2">2x</option>
              </select>
            </div>
          </div>
        </div>

        <audio id="audio-player" preload="metadata">
          <source id="audio-source" src="${getEpisodeAudio(currentEpisode)}" type="audio/mpeg">
          O seu navegador não suporta o elemento de áudio.
        </audio>
      </div>

      <div class="header">
        <span class="header-badge">Substância ativa</span>
        <h1>Metamizol</h1>
      </div>

      <div class="episode-content" id="episode-content">
        ${getEpisodeContent(currentEpisode)}
      </div>

      <div class="cta-row">
        <a class="btn" href="#/">Voltar ao início</a>
      </div>
    `;

    root.appendChild(container);
    setupEpisodeSelector();
    setupAudioPlayer();
  }


  function getCurrentEpisode() {
    const hash = location.hash;
    const match = hash.match(/episode=(\d+)/);
    return match ? parseInt(match[1]) : 1;
  }

  function getEpisodeTitle(episode) {
    const titles = {
      1: "Episódio 1: Metamizol: a linha entre o fármaco e risco",
      2: "Episódio 2: Perfil toxicológico do metamizol e risco de agranulocitose",
      3: "Episódio 3: Metamizol: Sinais de alarme ",
      4: "Episódio 4: Uso Racional do metamizol: Segurança e Prevenção"
    };
    return titles[episode] || titles[1];
  }

  function getEpisodeDuration(episode) {
    const durations = {
      1: "2:33",
      2: "2:33",
      3: "2:10",
      4: "4:22"
    };
    return durations[episode] || durations[1];
  }

  function getEpisodeAudio(episode) {
    // Caminhos para os ficheiros de áudio - episodios 2 e 4 já presentes
    const audioFiles = {
      1: "audio/episodio1.mp3", // placeholder até existir
      2: "audio/episodio2.mp3",
      3: "audio/episodio3.mp3", // placeholder até existir
      4: "audio/episodio4.mp3"
    };
    return audioFiles[episode] || audioFiles[1];
  }

  function getEpisodeContent(episode) {
    const contents = {
      1: `
        <p class="lead">Bem-vindo ao primeiro episódio sobre o Metamizol. Neste episódio, vamos explorar o que é esta substância e o seu contexto histórico.</p>
        <div class="content-section">
          <h3>O que é o Metamizol?</h3>
          <p>Neste episódio introduzimos o metamizol (dipirona ou Nolotil). Descrevemos o que é exatamente este potente analgésico e antipirético, em que situações é mais usado e o seu mecanismo geral de ação. </p>
        </div>
        <div class="content-section">
          <h3>Contexto Histórico</h3>
          <p>Abordamos também o seu histórico e o motivo pelo qual este medicamento, amplamente usado em Portugal e na América Latina, foi retirado do mercado em vários países como os EUA e o Reino Unido.</p>
        </div>
      `,
      2: `
        <p class="lead">No segundo episódio, vamos entender o perfil toxiológico desta substância e o que é a agranulocitose. </p>
        <div class="content-section">
          <h3>Perfil Toxicológico e Agranulocitose </h3>
          <p>Neste episódio, exploramos os riscos associados ao metamizol, focando-nos no seu perfil toxicológico. Detalhamos o que é a agranulocitose, e discutimos como ela pode ser provocada por este fármaco. Também abordamos o potencial de danos hepáticos e as diferentes hipóteses que tentam explicar o mecanismo pelo qual o metamizol se torna tóxico.</p>
        </div>
      `,
      3: `
        <p class="lead">O terceiro episódio foca nos sinais de alarme associados ao uso do metamizol. </p>
        <div class="content-section">
          <h3>Sinais de Alarme</h3>
          <p>O foco deste episódio é ajudar os ouvintes a reconhecer os alertas associados ao uso do metamizol . Descrevemos os principais sintomas de toxicidade a que deve estar atento, abrangendo os sinais relacionados com a ocorrência de agranulocitose, a lesão hepática e as reações alérgicas graves. Por fim, abordamos os sinais de toma em doses excessivas (sobredosagem).</p>
        </div>
      `,
      4: `
        <p class="lead">No episódio final, vamos partilhar recomendações para o uso racional do metamizol.</p>
        <div class="content-section">
          <h3>Segurança e Prevenção</h3>
          <p>No último episódio, o tema central é a segurança e o uso responsável do metamizol. Apresentamos as principais formas de prevenir a ocorrência de efeitos adversos e como deve proceder se surgirem sinais de alarme. Também são discutidas as interações medicamentosas que podem afetar a eficácia de outros fármacos ou aumentar o risco de toxicidade. </p>
        </div>
      `
    };
    return contents[episode] || contents[1];
  }

  function setupEpisodeSelector() {
    const button = document.getElementById('episode-button');
    const menu = document.getElementById('episode-menu');
    const episodeItems = document.querySelectorAll('.episode-item');

    button.addEventListener('click', () => {
      menu.classList.toggle('show');
    });

    episodeItems.forEach(item => {
      item.addEventListener('click', () => {
        const episode = parseInt(item.dataset.episode);
        const newUrl = `#/metamizol?episode=${episode}`;
        location.hash = newUrl;
        menu.classList.remove('show');
        
        // Atualizar conteúdo do episódio
        document.getElementById('current-episode-text').textContent = getEpisodeTitle(episode);
        document.getElementById('episode-content').innerHTML = getEpisodeContent(episode);
        
        // Atualizar player de áudio
        updateAudioPlayer(episode);
      });
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.episode-dropdown')) {
        menu.classList.remove('show');
      }
    });
  }

  function setupAudioPlayer() {
    const audio = document.getElementById('audio-player');
    const playButton = document.getElementById('play-button');
    const progressBar = document.getElementById('progress-bar');
    const progressFill = document.getElementById('progress-fill');
    const progressHandle = document.getElementById('progress-handle');
    const currentTimeEl = document.getElementById('current-time');
    const totalTimeEl = document.getElementById('total-time');
    const volumeSlider = document.getElementById('volume-slider');
    const speedSelect = document.getElementById('speed-select');
    const playerTitle = document.getElementById('player-title');
    const playerDuration = document.getElementById('player-duration');

    let isPlaying = false;

    // Play/Pause
    playButton.addEventListener('click', () => {
      if (isPlaying) {
        audio.pause();
      } else {
        audio.play();
      }
    });

    // Atualizar estado do botão
    audio.addEventListener('play', () => {
      isPlaying = true;
      playButton.classList.add('playing');
    });

    audio.addEventListener('pause', () => {
      isPlaying = false;
      playButton.classList.remove('playing');
    });

    // Atualizar tempo atual
    audio.addEventListener('timeupdate', () => {
      const currentTime = audio.currentTime;
      const duration = audio.duration;
      
      if (duration) {
        const progress = (currentTime / duration) * 100;
        progressFill.style.width = `${progress}%`;
        progressHandle.style.left = `${progress}%`;
        
        currentTimeEl.textContent = formatTime(currentTime);
        totalTimeEl.textContent = formatTime(duration);
      }
    });

    // Clique na barra de progresso
    progressBar.addEventListener('click', (e) => {
      const rect = progressBar.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      const duration = audio.duration;
      
      if (duration) {
        const newTime = (clickX / width) * duration;
        audio.currentTime = newTime;
      }
    });

    // Controle de volume
    volumeSlider.addEventListener('input', (e) => {
      audio.volume = e.target.value / 100;
    });

    // Velocidade de reprodução
    speedSelect.addEventListener('change', (e) => {
      audio.playbackRate = parseFloat(e.target.value);
    });

    // Carregar metadados
    audio.addEventListener('loadedmetadata', () => {
      totalTimeEl.textContent = formatTime(audio.duration);
    });
  }

  function updateAudioPlayer(episode) {
    const audio = document.getElementById('audio-player');
    const audioSource = document.getElementById('audio-source');
    const playerTitle = document.getElementById('player-title');
    const playerDuration = document.getElementById('player-duration');
    const currentTimeEl = document.getElementById('current-time');
    const totalTimeEl = document.getElementById('total-time');
    const progressFill = document.getElementById('progress-fill');
    const progressHandle = document.getElementById('progress-handle');
    const playButton = document.getElementById('play-button');

    // Pausar áudio atual
    audio.pause();
    audio.currentTime = 0;

    // Atualizar fonte do áudio
    audioSource.src = getEpisodeAudio(episode);
    
    // Atualizar informações do player
    playerTitle.textContent = getEpisodeTitle(episode);
    playerDuration.textContent = `Duração: ${getEpisodeDuration(episode)}`;
    totalTimeEl.textContent = getEpisodeDuration(episode);
    currentTimeEl.textContent = "0:00";

    // Resetar progresso
    progressFill.style.width = "0%";
    progressHandle.style.left = "0%";
    playButton.classList.remove('playing');

    // Recarregar áudio
    audio.load();
  }

  function formatTime(seconds) {
    if (!isFinite(seconds)) return "0:00";
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }

  function renderNotFound() {
    const root = document.getElementById("app-root");
    if (!root) return;
    root.innerHTML = `
      <div class="container">
        <h1>Página não encontrada</h1>
        <p class="lead">A página que procura não existe.</p>
        <a class="btn" href="#/">Ir para Home</a>
      </div>
    `;
  }

  // ----- Podcast chapters -----
  /** @returns {{title:string, time:number}[]} */
  function getSampleChapters() {
    return [
      { title: "Introdução", time: 0 },
      { title: "Contexto clínico", time: 60 },
      { title: "Mecanismo de ação", time: 180 },
      { title: "Benefícios vs. riscos", time: 360 },
      { title: "Conclusão", time: 540 },
    ];
  }

  /**
   * @param {{title:string, time:number}[]} chapters
   * @param {HTMLAudioElement} audio
   */
  function renderChapters(chapters, audio) {
    const container = document.getElementById("chapters");
    if (!container) return;
    container.innerHTML = "";

    for (const chapter of chapters) {
      const row = document.createElement("div");
      row.className = "chapter";

      const button = document.createElement("button");
      button.type = "button";
      button.textContent = chapter.title;
      button.addEventListener("click", () => {
        if (isFinite(audio?.duration || NaN)) {
          audio.currentTime = chapter.time;
          audio.play().catch(() => {});
        }
      });

      const time = document.createElement("span");
      time.className = "timestamp";
      time.textContent = formatTime(chapter.time);

      row.appendChild(button);
      row.appendChild(time);
      container.appendChild(row);
    }
  }

  function formatTime(totalSeconds) {
    const seconds = Math.max(0, Math.floor(totalSeconds));
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  // ----- Boot -----
  window.addEventListener("hashchange", navigate);
  window.addEventListener("DOMContentLoaded", navigate);
})();

