maptilersdk.config.apiKey = 'uSfRi1w3CVBM6lTlf5v4';
const map = new maptilersdk.Map({
container: 'map', // container's id or the HTML element in which the SDK will render the map
style: maptilersdk.MapStyle.STREETS,
center: coordinates, // starting position [lng, lat]
zoom: 10, // starting zoom
});





const marker = new maptilersdk.Marker({
  color: "#FF5A5F",
//   draggable: true
})
  .setLngLat(coordinates)
  .addTo(map)
  .setPopup(popup)
  


