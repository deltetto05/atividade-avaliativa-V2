"use strict";

/**
 * App Buenas Viagens — inicialização isolada em IIFE para evitar poluir o escopo global.
 * Mantém o mesmo comportamento com um estilo de código diferente.
 */
(function () {
    // Utilitários de DOM com apelidos curtos
    const qs = (s) => document.querySelector(s);
    const qsa = (s) => document.querySelectorAll(s);

        /** @type {{reviews: Array<{text:string,cite:string,avatar:string}>, index:number}} */
    const store = {
            reviews: [
                {
                    text:
                        "Experiência excelente do início ao fim. Organização impecável e destinos inesquecíveis.",
                    cite: "- Ana Souza, Exploradora",
                    avatar: "https://source.unsplash.com/100x100/?woman,profile,traveler",
                }
            ],
        index: 0,
    };

    // Referências ao DOM centralizadas
    const dom = {
        btnMobile: qs('#btn-mobile'),
        nav: qs('#nav'),
        searchForm: qs('#form-busca'),
        menuLinks: qsa('#menu a[href^="#"]'),
        reviewText: qs('.card-depoimento p'),
        reviewCite: qs('.card-depoimento cite'),
        reviewAvatar: qs('.review-avatar img'),
        leftArrow: qs('.left-arrow'),
        rightArrow: qs('.right-arrow'),
    };

    /** Atualiza o conteúdo do card de depoimento.
     * @param {number} i Índice do depoimento
     */
    function setReview(i) {
        if (!dom.reviewText || !dom.reviewCite || !dom.reviewAvatar) return;
        const r = store.reviews[i];
        dom.reviewText.textContent = r.text;
        dom.reviewCite.textContent = r.cite;
        dom.reviewAvatar.src = r.avatar;
        dom.reviewAvatar.alt = `Foto de perfil de ${r.cite.replace('- ', '')}`;
    }

    /** Alterna o menu mobile com atualização de ARIA */
    function toggleMenu(ev) {
        if (ev.type === 'touchstart') ev.preventDefault();
        const active = dom.nav.classList.toggle('active');
        ev.currentTarget.setAttribute('aria-expanded', String(active));
        ev.currentTarget.setAttribute('aria-label', active ? 'Fechar Menu' : 'Abrir Menu');
    }

    /** Fecha o menu quando clicar em um link */
    function closeMenu() {
        if (dom.nav.classList.contains('active')) {
            dom.nav.classList.remove('active');
            dom.btnMobile?.setAttribute('aria-expanded', 'false');
            dom.btnMobile?.setAttribute('aria-label', 'Abrir Menu');
        }
    }

    /** Trata envio do formulário de busca */
    function onSearch(ev) {
        ev.preventDefault();
        const destino = qs('#destino')?.value || '';
        const dataIda = qs('#ida')?.value || '';
        const dataVolta = qs('#volta')?.value || '';

        if (dataIda && dataVolta && dataVolta < dataIda) {
            alert('Ops! A data de volta não pode ser anterior à data de ida.');
            return;
        }
        console.info(`[Busca] destino="${destino}" ida=${dataIda} volta=${dataVolta}`);
        alert(`Busca iniciada para: ${destino}!\n(Isto é apenas uma demonstração Front-End)`);
    }

        function nextReview() {
            if (store.reviews.length < 2) return; // nada a fazer
            store.index = (store.index + 1) % store.reviews.length;
            setReview(store.index);
        }

        function prevReview() {
            if (store.reviews.length < 2) return; // nada a fazer
            store.index = (store.index - 1 + store.reviews.length) % store.reviews.length;
            setReview(store.index);
        }

    // Vincula eventos
    function bind() {
        if (dom.btnMobile) {
            dom.btnMobile.addEventListener('click', toggleMenu);
            dom.btnMobile.addEventListener('touchstart', toggleMenu);
        }
        dom.searchForm?.addEventListener('submit', onSearch);
        dom.menuLinks.forEach((link) => link.addEventListener('click', closeMenu));
        dom.leftArrow?.addEventListener('click', prevReview);
        dom.rightArrow?.addEventListener('click', nextReview);
    }

    // Bootstrap
    bind();
    setReview(store.index);
})();