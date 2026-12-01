$(function () {
    $('.painel button').on('click', function () {
        var $painel = $(this).parent();
        var aberto = $painel.toggleClass('painel-aberto').hasClass('painel-aberto');

        $(this)
            .text(aberto ? 'Mostrar menos' : 'Mostrar mais')
            .attr('aria-expanded', aberto);
    });

    $('.menu-departamentos > nav > ul > li > a[href="#"]').on('click', function (event) {
        event.preventDefault();
        var $item = $(this).parent('li');

        var aberto = !$item.hasClass('submenu-aberto');

        $('.menu-departamentos > nav > ul > li')
            .not($item)
            .removeClass('submenu-aberto submenu-fechado');

        $item
            .toggleClass('submenu-aberto', aberto)
            .toggleClass('submenu-fechado', !aberto);
    });

    $(document).on('keydown.universeExplosion', function (event) {
        if (event.key.toLowerCase() !== 'q' || event.repeat) {
            return;
        }

        explodeUniverse();
    });
});

function explodeUniverse() {
    var body = document.body;
    var explosion = document.createElement('div');

    explosion.className = 'universe-explosion';
    explosion.setAttribute('aria-hidden', 'true');

    for (var particle = 0; particle < 48; particle++) {
        var fragment = document.createElement('span');
        var angle = Math.random() * Math.PI * 2;
        var distance = 180 + Math.random() * Math.max(window.innerWidth, window.innerHeight) * 0.5;

        fragment.style.setProperty('--x', Math.cos(angle) * distance + 'px');
        fragment.style.setProperty('--y', Math.sin(angle) * distance + 'px');
        fragment.style.setProperty('--delay', Math.random() * 0.12 + 's');
        fragment.style.setProperty('--color', 'hsl(' + Math.floor(Math.random() * 360) + ' 100% 65%)');
        explosion.appendChild(fragment);
    }

    body.appendChild(explosion);
    body.classList.remove('universo-explodindo');
    void body.offsetWidth;
    body.classList.add('universo-explodindo');

    window.setTimeout(function () {
        body.classList.remove('universo-explodindo');
        explosion.remove();
    }, 1800);
}