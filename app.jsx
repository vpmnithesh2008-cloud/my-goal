const h = React.createElement;
const { useEffect, useState } = React;

function Icon({ name }) {
	return h('i', { className: `icon icon-${name}`, 'aria-hidden': 'true' });
}

function RouteStop({ state = '', icon, title, detail }) {
	return h('div', { className: `route-stop ${state}` },
		h('span', { className: 'stop-marker' }, h(Icon, { name: icon })),
		h('div', null, h('strong', null, title), h('small', null, detail))
	);
}

function Tracker() {
	const [zoom, setZoom] = useState(1);
	const [updatedAt, setUpdatedAt] = useState(12);
	const [isRefreshing, setIsRefreshing] = useState(false);

	useEffect(() => {
		const timer = setInterval(() => setUpdatedAt((seconds) => Math.min(seconds + 1, 59)), 1000);
		return () => clearInterval(timer);
	}, []);

	function notify(message) {
		document.dispatchEvent(new CustomEvent('beacon:toast', { detail: message }));
	}

	function refreshLocation() {
		setIsRefreshing(true);
		setUpdatedAt(0);
		setTimeout(() => setIsRefreshing(false), 450);
		notify('Bus location refreshed just now');
	}

	const mapScene = h('div', { className: 'map-scene', style: { transform: `scale(${zoom})` } },
		h('div', { className: 'map-road map-road-a' }), h('div', { className: 'map-road map-road-b' }), h('div', { className: 'map-road map-road-c' }), h('div', { className: 'map-road map-road-d' }),
		h('div', { className: 'map-label label-park' }, 'Oakwood Park'), h('div', { className: 'map-label label-market' }, 'Maple Market'), h('div', { className: 'map-label label-school' }, 'Greenfield Academy'),
		h('div', { className: 'map-route' }, h('span', { className: 'route-dot start' }), h('span', { className: 'route-dot current' }), h('span', { className: 'route-dot end' })),
		h('div', { className: 'map-pin home' }, h(Icon, { name: 'map-pin' })), h('div', { className: 'map-pin school' }, h(Icon, { name: 'school' })),
		h('div', { className: 'moving-bus' }, h(Icon, { name: 'bus-front' }), h('span', null, 'TN 09 AB 2456'))
	);

	const mapControls = h('div', { className: 'map-controls' },
		h('button', { className: 'map-control', 'aria-label': 'Zoom in', onClick: () => setZoom((value) => Math.min(value + 0.1, 1.35)) }, h(Icon, { name: 'plus' })),
		h('button', { className: 'map-control', 'aria-label': 'Zoom out', onClick: () => setZoom((value) => Math.max(value - 0.1, 0.8)) }, h(Icon, { name: 'minus' })),
		h('button', { className: 'map-control', 'aria-label': 'Locate bus', onClick: () => { setZoom(1); refreshLocation(); } }, h(Icon, { name: 'crosshair' }))
	);

	const map = h('div', { className: 'live-map', 'aria-label': 'Live map showing bus TN 09 AB 2456 travelling from Oakwood to Greenfield Academy' },
		mapScene,
		h('div', { className: 'map-header' }, h('span', { className: 'map-chip' }, h(Icon, { name: 'radio' }), ' Live tracking'), h('span', { className: 'map-updated' }, updatedAt === 0 ? 'Updated just now' : `Updated ${updatedAt} sec ago`)),
		mapControls
	);

	const ride = h('article', { className: 'boarding-card card live-ride-card' },
		h('div', { className: 'card-top' }, h('div', null, h('p', { className: 'eyebrow warm' }, 'Morning journey'), h('h2', null, 'Aarav is on the way')), h('span', { className: 'status-tag success' }, h(Icon, { name: 'check' }), ' Boarded')),
		h('div', { className: 'ride-eta' }, h('div', null, h('span', null, 'Arriving at school in'), h('strong', null, '18 ', h('small', null, 'min'))), h('div', { className: 'eta-time' }, h('strong', null, '08:18'), h('span', null, 'AM arrival'))),
		h('div', { className: 'ride-route' }, h(RouteStop, { state: 'done', icon: 'check', title: 'Oakwood stop', detail: '07:39 AM · Picked up' }), h(RouteStop, { state: 'active', icon: 'bus-front', title: 'On route', detail: 'Near Maple Market' }), h(RouteStop, { icon: 'school', title: 'Greenfield Academy', detail: '08:18 AM · Estimated' })),
		h('div', { className: 'ride-footer' }, h('span', null, h(Icon, { name: 'users' }), ' 24 students on board'), h('button', { className: 'card-link', onClick: refreshLocation, disabled: isRefreshing }, isRefreshing ? 'Refreshing...' : 'Refresh location', ' ', h(Icon, { name: 'refresh-cw' })))
	);

	return h('section', { className: 'transport-hero', id: 'transport' }, map, ride);
}

ReactDOM.createRoot(document.getElementById('react-tracker-root')).render(h(Tracker));
