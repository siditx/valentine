let noClickCount = 0;

function goTo(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function showMessage() {
    document.getElementById('letter-img').style.display = 'none';
    document.getElementById('valentine-content').style.display = 'flex';
    document.getElementById('btn-group').style.display = 'flex';
    
    const textElement = document.getElementById('message-text');
    textElement.innerHTML = "My life is much brighter with you in it. <br> Every moment we spend together is like a favorite song on repeat. <br><br> <b>Will you be my Valentine?</b>";
    textElement.classList.add('visible');
}

function moveButton() {
    if (noClickCount >= 1) {
        const btn = document.getElementById('no-btn');
    
        const x = Math.random() * (window.innerWidth - btn.offsetWidth);
        const y = Math.random() * (window.innerHeight - btn.offsetHeight);
        
        btn.style.position = 'fixed';
        btn.style.left = x + 'px';
        btn.style.top = y + 'px';
    }
}

function checkCertainty() {
    noClickCount++;
    
    if (noClickCount === 1) {
        document.getElementById('valentine-content').style.display = 'none';
        document.getElementById('uncertain').style.display = 'flex';
    }
}

function celebrate() {
    document.getElementById('valentine-content').style.display = 'none';
    document.getElementById('uncertain').style.display = 'none';
    document.getElementById('btn-group').style.display = 'none';
    document.getElementById('celebration').style.display = 'flex';
}
function createHeart() {
    const container = document.getElementById('hearts-container');
    const heart = document.createElement('img');
    
    heart.src = 'assets/heart.png'; 
    heart.classList.add('heart-fall');
    
    heart.style.left = Math.random() * 100 + "vw";
    
    const size = Math.random() * 40 + 25;
    heart.style.width = size + "px";
    
    const duration = Math.random() * 5 + 5;
    heart.style.animationDuration = duration + "s";
    
    heart.style.opacity = Math.random() * 0.5 + 0.3;

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

setInterval(createHeart, 600);