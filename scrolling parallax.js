const layer1 = document.querySelector('.one')
const layer2 = document.querySelector('.two')
const layer3 = document.querySelector('.three')
const layer4 = document.querySelector('.four')

let currentScroll = 0;

function smoothParallax() {
	currentScroll += (window.scrollX - currentScroll) * 0.08;

	layer1.style.transform = 'translateX(' + (currentScroll * -0.18) + 'px)';
	layer2.style.transform = 'translateX(' + (currentScroll * -0.15) + 'px)';
	layer3.style.transform = 'translateX(' + (currentScroll * -0.25) + 'px)';
	layer4.style.transform = 'translateX(' + (currentScroll * -0.50) + 'px)';

	requestAnimationFrame(smoothParallax); //creates frames that smoothens transition from currentScroll to window.scrollX
}

smoothParallax();