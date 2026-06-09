// Mini juego: Cloud Clicker
function startClicker() {
    let points = 0;
    const content = document.getElementById('game-content');
    content.innerHTML = `
        <h2>☁️ Cloud Clicker ☁️</h2>
        <div id="cloud" style="font-size: 5rem; cursor: pointer;">☁️</div>
        <p>Nubes juntadas: <span id="score">0</span></p>
    `;
    const cloudDiv = document.getElementById('cloud');
    const scoreSpan = document.getElementById('score');
    cloudDiv.onclick = () => {
        points++;
        scoreSpan.innerText = points;
        cloudDiv.style.transform = 'scale(1.1)';
        setTimeout(() => cloudDiv.style.transform = 'scale(1)', 100);
    };
}

// Mini juego: Memoria
function startMemory() {
    const icons = ['☁️', '🌈', '☁️', '🌈', '⭐', '⭐', '🌙', '🌙'];
    const shuffled = icons.sort(() => 0.5 - Math.random());
    let selected = [], matched = [];
    const content = document.getElementById('game-content');
    content.innerHTML = `<div id="memory-board" style="display: grid; grid-template-columns: repeat(4, 80px); gap: 10px; justify-content: center;"></div>`;
    const board = document.getElementById('memory-board');
    
    function render() {
        board.innerHTML = '';
        shuffled.forEach((icon, i) => {
            const card = document.createElement('div');
            card.style.background = matched.includes(i) ? '#c8e7ff' : '#ffefc0';
            card.style.borderRadius = '20px';
            card.style.padding = '20px';
            card.style.fontSize = '2rem';
            card.style.cursor = 'pointer';
            card.innerText = (matched.includes(i) || selected.includes(i)) ? icon : '❓';
            card.onclick = () => {
                if (selected.length === 2 || matched.includes(i) || selected.includes(i)) return;
                selected.push(i);
                render();
                if (selected.length === 2) {
                    if (shuffled[selected[0]] === shuffled[selected[1]]) {
                        matched.push(...selected);
                        selected = [];
                        render();
                    } else {
                        setTimeout(() => { selected = []; render(); }, 800);
                    }
                }
            };
            board.appendChild(card);
        });
    }
    render();
}

// Controlador de juegos
document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const gameCard = e.target.closest('.game-card');
        const gameType = gameCard.dataset.game;
        if (gameType === 'clicker') startClicker();
        if (gameType === 'memory') startMemory();
        document.querySelector('.game-grid').style.display = 'none';
        document.getElementById('game-area').style.display = 'block';
    });
});

document.getElementById('back-btn').onclick = () => {
    document.querySelector('.game-grid').style.display = 'flex';
    document.getElementById('game-area').style.display = 'none';
    document.getElementById('game-content').innerHTML = '';
};

// Ocultar área de juego al inicio
document.getElementById('game-area').style.display = 'none';