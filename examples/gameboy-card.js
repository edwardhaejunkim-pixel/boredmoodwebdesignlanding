function createCard(delay) {
    const card = document.createElement('div');
    card.className = 'generated-card';
    card.style.animationDelay = `${delay}ms`;

    const layouts = [
        `<div class="mini-ui-el" style="width: 100%"></div><div class="mini-ui-el half"></div><div class="mini-ui-el half"></div>`,
        `<div class="mini-ui-el half"></div><div class="mini-ui-el half"></div><div class="mini-ui-el" style="width: 100%; height: 40%"></div>`,
        `<div class="mini-ui-el" style="width: 30%; height: 100%"></div><div class="mini-ui-el" style="width: 68%; height: 100%"></div>`
    ];

    const randomLayout = layouts[Math.floor(Math.random() * layouts.length)];

    card.innerHTML = `
        <div class="mini-ui-header"></div>
        <div class="mini-ui-body">
            ${randomLayout}
        </div>
    `;
    return card;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { createCard };
}
