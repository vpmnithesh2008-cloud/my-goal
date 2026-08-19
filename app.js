const toast = document.querySelector('#toast');
let toastTimer;
const trackerDialog = document.querySelector('#trackerDialog');
const busSearch = document.querySelector('#busSearch');
const busNumber = document.querySelector('#busNumber');
const trackerResult = document.querySelector('.tracker-result');
const knownBuses = new Set(['TN 09 AB 2456', 'TN09AB2456']);

function showToast(message) {
	toast.querySelector('span').textContent = message;
	toast.classList.add('show');
	clearTimeout(toastTimer);
	toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

document.addEventListener('beacon:toast', (event) => showToast(event.detail));

document.querySelector('#refreshButton').addEventListener('click', () => {
	showToast('Updates refreshed just now');
});

document.querySelectorAll('[data-toast]').forEach((button) => {
	button.addEventListener('click', () => showToast(button.dataset.toast));
});

document.querySelectorAll('.map-control').forEach((button) => {
	button.addEventListener('click', () => {
		const label = button.getAttribute('aria-label');
		showToast(label === 'Locate bus' ? 'Map centered on TN 09 AB 2456' : `${label} control selected`);
	});
});

document.querySelectorAll('[data-view="transport"]').forEach((button) => {
	button.addEventListener('click', () => trackerDialog.showModal());
});

document.querySelector('#closeTracker').addEventListener('click', () => trackerDialog.close());
busSearch.addEventListener('submit', (event) => {
	event.preventDefault();
	const enteredBus = busNumber.value.trim().toUpperCase().replace(/\s+/g, ' ');
	const normalizedBus = enteredBus.replace(/\s/g, '');
	const isKnownBus = knownBuses.has(enteredBus) || knownBuses.has(normalizedBus);

	if (!isKnownBus) {
		trackerResult.hidden = true;
		busNumber.setAttribute('aria-invalid', 'true');
		showToast('No active bus found for that number');
		busNumber.focus();
		return;
	}

	busNumber.value = 'TN 09 AB 2456';
	busNumber.removeAttribute('aria-invalid');
	trackerResult.hidden = false;
	showToast('Showing the latest bus location');
});

busNumber.addEventListener('input', () => {
	busNumber.removeAttribute('aria-invalid');
	trackerResult.hidden = false;
});

document.querySelectorAll('.segmented button').forEach((button) => {
	button.addEventListener('click', () => {
		document.querySelectorAll('.segmented button').forEach((item) => item.classList.remove('selected'));
		button.classList.add('selected');
		const filter = button.dataset.filter;
		document.querySelectorAll('.update-card').forEach((card) => {
			card.hidden = filter !== 'all' && card.dataset.category !== filter;
		});
	});
});

document.querySelectorAll('.nav-link, .card-link[data-view]').forEach((link) => {
	link.addEventListener('click', () => {
		const target = link.getAttribute('href');
		if (target) {
			document.querySelectorAll('.nav-link').forEach((item) => item.classList.remove('active'));
			const matchingLink = document.querySelector(`.nav-link[href="${target}"]`);
			matchingLink?.classList.add('active');
		}
	});
});
