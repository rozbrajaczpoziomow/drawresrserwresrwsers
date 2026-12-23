const glass = document.getElementById('magnifying-glass'); // <div>
const desk = document.getElementById('desk'); // <div>
const glassRect = glass.getBoundingClientRect();
const deskRect = desk.getBoundingClientRect();

let x = 10;
let y = 10;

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

    glass.style.left = `${x - 10}px`;
    glass.style.top = `${y - 10}px`;

    for(const candy of document.getElementsByClassName('object')) {
        if(x !== candy.offsetLeft || y !== candy.offsetTop) {
            if(candy.classList.contains('big')) {
                candy.classList.remove('big');
                document.getElementById(`${candy.id}-drawer`).classList.remove('open');
            }
            continue;
        }
        candy.classList.add('big');
        console.log(`${candy.id}-drawer`)
        document.getElementById(`${candy.id}-drawer`).classList.add('open');
    }
});