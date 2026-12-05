/* Send visitors to the Arabic or English preview, keeping any link fragment. */
(function () {
  var langs = (navigator.languages || [navigator.language || '']).join(',').toLowerCase();
  var target = /(^|,)ar/.test(langs) ? 'ar/' : 'en/';
  location.replace(target + location.hash);
})();
