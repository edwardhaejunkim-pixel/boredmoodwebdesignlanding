const { createCard } = require('../examples/gameboy-card');

/**
 * Enhanced minimal DOM mock.
 * Since jsdom is unavailable in the environment, we use a custom mock
 * to test the HTML generation and property assignment.
 */
class MockElement {
    constructor(tagName) {
        this.tagName = tagName.toUpperCase();
        this.className = '';
        this.style = {
            animationDelay: ''
        };
        this.innerHTML = '';
        this.children = [];
    }

    appendChild(child) {
        this.children.push(child);
        return child;
    }
}

global.document = {
    createElement: (tagName) => new MockElement(tagName)
};

describe('createCard', () => {
    test('should create a div element with the correct class', () => {
        const card = createCard(100);
        expect(card.tagName).toBe('DIV');
        expect(card.className).toBe('generated-card');
    });

    test('should set the correct animation delay', () => {
        const delay = 500;
        const card = createCard(delay);
        expect(card.style.animationDelay).toBe(`${delay}ms`);
    });

    test('should have header and body in innerHTML', () => {
        const card = createCard(0);
        expect(card.innerHTML).toContain('mini-ui-header');
        expect(card.innerHTML).toContain('mini-ui-body');
    });

    test('should generate different layouts based on Math.random', () => {
        const spy = jest.spyOn(Math, 'random');

        // Test layout 0: layouts[0]
        // layouts.length is 3. Math.floor(0.1 * 3) = 0
        spy.mockReturnValue(0.1);
        const card0 = createCard(0);
        expect(card0.innerHTML).toContain('width: 100%');

        // Test layout 1: layouts[1]
        // Math.floor(0.4 * 3) = 1
        spy.mockReturnValue(0.4);
        const card1 = createCard(0);
        expect(card1.innerHTML).toContain('height: 40%');

        // Test layout 2: layouts[2]
        // Math.floor(0.8 * 3) = 2
        spy.mockReturnValue(0.8);
        const card2 = createCard(0);
        expect(card2.innerHTML).toContain('width: 30%');

        spy.mockRestore();
    });
});
