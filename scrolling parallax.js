const layer1 = document.querySelector('.one');
const layer2 = document.querySelector('.two');
const layer3 = document.querySelector('.three');
const layer4 = document.querySelector('.four');

let currentScroll = 0;

let mouseX = 0;
let mouseY = 0;
let currentMouseX = 0;
let currentMouseY = 0;

window.addEventListener('mousemove', (event) => {
  mouseX = (event.clientX / window.innerWidth) - 0.5;
  mouseY = (event.clientY / window.innerHeight) - 0.5;
});

function smoothParallax() {
	currentScroll += (window.scrollX - currentScroll) * 0.08;
	currentMouseX += (mouseX - currentMouseX) * 0.08;
	currentMouseY += (mouseY - currentMouseY) * 0.08;

	layer1.style.transform = 'translate(' + ((currentScroll * -0.18) + (currentMouseX * -3)) + 'px,' + (-3 * currentMouseY) + 'px)';
	layer2.style.transform = 'translate(' + ((currentScroll * -0.15) + (currentMouseX * -8)) + 'px,' + (-8 * currentMouseY) + 'px)';
	layer3.style.transform = 'translate(' + ((currentScroll * -0.25) + (currentMouseX * -30)) + 'px,' + (-30 * currentMouseY) + 'px)';
	layer4.style.transform = 'translate(' + ((currentScroll * -0.50) + (currentMouseX * -45)) + 'px,' + (-45 * currentMouseY) + 'px)';

	requestAnimationFrame(smoothParallax); //creates frames that smoothens transition from currentScroll to window.scrollX
}

smoothParallax();
