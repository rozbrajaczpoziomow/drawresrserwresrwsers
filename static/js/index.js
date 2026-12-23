// 1. grab the glass from the page
const glass = document.getElementById('magnifying-glass'); // <div>
const desk = document.getElementById('desk');
const glassRect = glass.getBoundingClientRect();
const deskRect = desk.getBoundingClientRect();

// 2. remember where the glass is (x and y)
let x = 10;
let y = 10;

// 3. when a key is pressed...
document.addEventListener('keydown', ev => {
    // a. ignore keys that aren't arrows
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

    glass.style.left = `${x - 10}px`;
    glass.style.top = `${y - 10}px`;

    for(const candy of document.getElementsByClassName('object')) {
        if(x !== candy.offsetLeft || y !== candy.offsetTop) {
            candy.classList.remove('big');
            continue;
        }
        candy.classList.add('big');
    }
});