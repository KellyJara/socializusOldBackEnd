export default {
  getCurrentPosition: (success, error, options) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(success, error, options);
    } else {
      error?.({ code: 1, message: 'Geolocation not supported' });
    }
  },
  watchPosition: navigator.geolocation?.watchPosition?.bind(navigator.geolocation),
  clearWatch: navigator.geolocation?.clearWatch?.bind(navigator.geolocation),
};