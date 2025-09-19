// ***********************************************
// Custom commands for SIL QA Assessment
// ***********************************************

// Login command for reusability
Cypress.Commands.add('login', (username = 'admin', password = '1234') => {
    cy.visit('http://localhost:3000/login');
    cy.get('#login-username').type(username);
    cy.get('#login-password').type(password);
    cy.get('#login-button').click();
    cy.url().should('include', '/home');
});

// Navigate to photos page command
Cypress.Commands.add('navigateToPhotos', () => {
    cy.get('#nav-photos').click();
    cy.url().should('include', '/photos');
    cy.get('#photos-grid').should('be.visible');
});

// Search photos command
Cypress.Commands.add('searchPhotos', (searchTerm) => {
    cy.get('#photos-search-input').clear().type(searchTerm);
});

// Get photos count command
Cypress.Commands.add('getPhotosCount', () => {
    return cy.get('#photos-grid div').its('length');
});

// Validate search results command
Cypress.Commands.add('validateSearchResults', (expectedTerm, shouldHaveResults = true) => {
    if (shouldHaveResults) {
        cy.get('#photos-grid div').should('have.length.greaterThan', 0);
        cy.get('#photos-grid div').each(($el) => {
            cy.wrap($el).find('p').invoke('text').should('match', new RegExp(expectedTerm, 'i'));
        });
    } else {
        cy.get('#photos-grid div').should('have.length', 0);
    }
});

// Wait for photos to load command
Cypress.Commands.add('waitForPhotosToLoad', () => {
    cy.get('#photos-grid').should('be.visible');
    cy.get('#photos-grid div').should('have.length.greaterThan', 0);
});