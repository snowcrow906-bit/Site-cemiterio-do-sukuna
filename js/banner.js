var banners = ["img/destaque.png", "img/destaque2.png"];
var bannerAtual = 0;

function trocaBanner() {
	bannerAtual = (bannerAtual + 1) % banners.length;
	document.querySelector(".banner-destaque img").src = banners[bannerAtual];
}

var timer = setInterval(trocaBanner, 4000);
var controle = document.querySelector(".banner-destaque button");

controle.addEventListener("click", function () {
	if (controle.classList.contains("pause")) {
		clearInterval(timer);
		controle.className = "play";
		controle.setAttribute("aria-label", "Reproduzir banners");
		controle.title = "Reproduzir banners";
	} else {
		timer = setInterval(trocaBanner, 4000);
		controle.className = "pause";
		controle.setAttribute("aria-label", "Pausar banners");
		controle.title = "Pausar banners";
	}
});