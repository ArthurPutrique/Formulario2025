let btn = document.getElementById('btn');

btn.addEventListener('mouseenter', entrou);
btn.addEventListener('mouseout', saiu);

function entrou() {
   btn.style.animation = "pulse 0.9s infinite";
}

function saiu() {
    btn.style.animation = 'none'
    btn.style.transform = "scale(1)";
}