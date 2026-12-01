var colorId = new URLSearchParams(window.location.search).get('cor');
var colorOption = colorId && document.getElementById(colorId);

if (colorOption && colorOption.matches('input[name="cor"]')) {
    colorOption.checked = true;
}