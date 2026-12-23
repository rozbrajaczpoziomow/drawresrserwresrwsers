const glass = document.getElementById('magnifying-glass'); // <div>
const desk = document.getElementById('desk'); // <div>
const playback = document.getElementById('playback'); // <audio>
const glassRect = glass.getBoundingClientRect();
const deskRect = desk.getBoundingClientRect();

let x = 10;
let y = 10;

function updateDisplay() {
    glass.style.left = `${x - 10}px`;
    glass.style.top = `${y - 10}px`;

    for(const candy of document.getElementsByClassName('object')) {
        if(Math.abs(x - candy.offsetLeft) > 10 || Math.abs(y - candy.offsetTop) > 10) {
            if(candy.classList.contains('big')) {
                candy.classList.remove('big');
                document.getElementById(`${candy.id}-drawer`).classList.remove('open');
                if(candy.id === 'song')
                    playback.pause();
            }
            continue;
        }
        candy.classList.add('big');
        document.getElementById(`${candy.id}-drawer`).classList.add('open');
        if(candy.id === 'song')
            setTimeout(() => {
                if(candy.classList.contains('big'))
                    playback.play();
            }, 800 + 600);
    }
}

document.addEventListener('keydown', ev => {
    const key = ev.key;
    if(key == 'ArrowLeft')
        x = Math.max(10, x - 10);
    else if(key == 'ArrowRight')
        x = Math.min(deskRect.width - glassRect.width, x + 10);
    else if(key == 'ArrowUp')
        y = Math.max(10, y - 10);
    else if(key == 'ArrowDown')
        y = Math.min(deskRect.height - glassRect.height, y + 10);
    else
        return;

    updateDisplay();
});

desk.addEventListener('mousemove', ev => {
    if(ev.clientX < deskRect.left || ev.clientX > deskRect.right || ev.clientY < deskRect.top || ev.clientY > deskRect.bottom)
        return;

    x = Math.min(deskRect.width - glassRect.width, Math.max(10, ev.clientX - deskRect.left - glassRect.width / 2 + 10));
    y = Math.min(deskRect.height - glassRect.height, Math.max(10, ev.clientY - deskRect.top - glassRect.height / 2 + 10));

    updateDisplay();
});



