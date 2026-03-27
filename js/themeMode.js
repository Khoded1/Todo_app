window.onload = function () {};

let darkmode = localStorage.getItem('dark-mode');
const themeSwitch = document.getElementById('theme_switch');

const enableDarkMode = () => {
	document.body.classList.add('dark-mode');
	localStorage.setItem('darkmode', 'enabled');
};
const disableDarkMode = () => {
	document.body.classList.remove('dark-mode');
	localStorage.setItem('darkmode', 'disabled');
};
if (darkmode === 'enabled') {
	enableDarkMode();
}
themeSwitch.addEventListener('click', () => {
	darkmode = localStorage.getItem('dark-mode');
	document.body.classList.toggle('dark-mode');
});
