'use strict';

const switcher = document.querySelector('.btn');

switcher.addEventListener('click', function() {
    document.body.classList.toggle('light-theme');
    document.body.classList.toggle('dark-theme');
});

const classname = document.body.className;
if (classname == 'light-theme') {
    switcher.textContent = 'dark'; 
} else {
    switcher.textContent = 'light'; 
}
console.log(`current class name: ${classname}`);
