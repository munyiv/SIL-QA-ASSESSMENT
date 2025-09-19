describe('Photos Search Functionality', () => {
    beforeEach(() => {
        // Cache login session for "admin"
        cy.session('admin', () => {
            cy.visit('http://localhost:3000/login');
            cy.get('#login-username').type('admin');
            cy.get('#login-password').type('1234');
            cy.get('#login-button').click();
        });

        // start each test on the Photos page
        cy.visit('http://localhost:3000/photos');
        cy.url().should('include', '/photos');
        cy.get('#photos-grid').should('be.visible');
        cy.get('#photos-grid div').should('have.length.greaterThan', 0);
    });

    it('Search should filter photos correctly with valid keyword', () => {
        cy.get('#photos-grid div').then(($initialPhotos) => {
            const initialCount = $initialPhotos.length;
            expect(initialCount).to.be.greaterThan(0);
        });

        cy.get('#photos-search-input').type('accusamus');

        cy.get('#photos-grid div').should('have.length.greaterThan', 0);
        cy.get('#photos-grid div').each(($el) => {
            cy.wrap($el).find('p').invoke('text').should('include', 'accusamus');
        });
    });

    it('Search should return empty grid when no results match', () => {
        cy.get('#photos-search-input').clear().type('audrey123');
        cy.get('#photos-grid div').should('have.length', 0);
    });

    it('Search should be case-insensitive', () => {
        cy.get('#photos-search-input').clear().type('ACCUSAMUS');
        cy.get('#photos-grid div').should('have.length.greaterThan', 0);
        cy.get('#photos-grid div').each(($el) => {
            cy.wrap($el).find('p').invoke('text').should('match', /accusamus/i);
        });
    });

    it('Search should work with partial matches', () => {
        cy.get('#photos-search-input').clear().type('acc');
        cy.get('#photos-grid div').should('have.length.greaterThan', 0);
        cy.get('#photos-grid div').each(($el) => {
            cy.wrap($el).find('p').invoke('text').should('match', /acc/i);
        });
    });

    it('Search should clear results when input is cleared', () => {
        cy.get('#photos-search-input').type('accusamus');
        cy.get('#photos-grid div').should('have.length.greaterThan', 0);

        cy.get('#photos-search-input').clear();
        cy.get('#photos-grid div').should('have.length.greaterThan', 0);
    });

    it('Search input should be accessible and functional', () => {
        cy.get('#photos-search-input')
            .should('be.visible')
            .should('be.enabled')
            .should('have.attr', 'placeholder', 'Search photos...');

        cy.get('#photos-search-input').type('test');
        cy.get('#photos-search-input').should('have.value', 'test');
    });

    it('Search should handle special characters', () => {
        cy.get('#photos-search-input').clear().type('@#$%');
        cy.get('#photos-grid div').should('have.length', 0);
    });

    it('Search should handle very long search terms', () => {
        const longSearchTerm = 'a'.repeat(100);
        cy.get('#photos-search-input').clear().type(longSearchTerm);
        cy.get('#photos-grid div').should('have.length', 0);
    });

    it('Search should maintain state during navigation', () => {
        cy.get('#photos-search-input').type('accusamus');
        cy.get('#photos-grid div').should('have.length.greaterThan', 0);

        cy.get('#nav-home').click();
        cy.get('#nav-photos').click();

        // Search should be cleared after navigation
        cy.get('#photos-search-input').should('have.value', '');
        cy.get('#photos-grid div').should('have.length.greaterThan', 0);
    });
});
