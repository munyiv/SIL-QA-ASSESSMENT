describe('Login Functionality', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/login');
  });

  it('should login successfully with valid credentials', () => {
    cy.get('#login-username').type('admin');
    cy.get('#login-password').type('1234');
    cy.get('#login-button').click();

    // Assert redirect to home
    cy.url().should('include', '/home');
    cy.contains('Welcome! Navigate to Users, Albums, or Photos.');
  });

  it('should show error on invalid credentials', () => {
    cy.get('#login-username').type('wrong');
    cy.get('#login-password').type('wrong');
    cy.get('#login-button').click();

    // Cypress handles alert
    cy.on('window:alert', (msg) => {
      expect(msg).to.equal('Invalid credentials (use admin/1234)');
    });

    // Stay on login page
    cy.url().should('include', '/login');
  });
});
