mapboxgl.accessToken = config.mapboxToken;  //git ignored

const beforeMap = new mapboxgl.Map({
	container: 'bay_area',
	style: 'mapbox://styles/kdgkim/cmhl1tbsd00qa01qwbreh0fzr',
	center: [-122.4, 37.8],
	zoom: 10
});