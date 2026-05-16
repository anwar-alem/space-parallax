let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let moun = document.getElementById('moun');
let moun1 = document.getElementById('moun1');
let river = document.getElementById('river');
let boa = document.getElementById('boa');
let spaceText = document.getElementById('spaceText');

window.addEventListener('scroll', function() {
    let value = window.scrollY;

    stars.style.left = value * 0.25 + 'px';
    
    moon.style.top = value * 1.05 + 'px';
    
    spaceText.style.top = value * 1 + 'px';
    
    moun.style.top = value * 0.5 + 'px';
    moun1.style.top = value * 0.3 + 'px';
    river.style.top = value * 0.15 + 'px';
    
    boa.style.top = value * 0.15 + 'px';
    boa.style.left = value * 1.5 + 'px';
});