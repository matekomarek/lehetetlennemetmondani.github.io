const igenBtn = document.getElementById('igen-btn');
const nemBtn = document.getElementById('nem-btn');

igenBtn.addEventListener('click', () => {
    window.location.href = 'igen.html';
});

nemBtn.addEventListener('click', () => {
    const randomX = Math.random() * (window.innerWidth - nemBtn.offsetWidth);
    const randomY = Math.random() * (window.innerHeight - nemBtn.offsetHeight);

    nemBtn.style.position = 'fixed';
    nemBtn.style.left = randomX + 'px';
    nemBtn.style.top = randomY + 'px';
});
