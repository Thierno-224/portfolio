import type axeCore from 'axe-core';

const home = Cypress.config('baseUrl')!;
const email = 'thiernomawiatoubah99@gmail.com';
const filename = 'cv-thierno-mawiatou-bah.pdf';

function visitPortfolio() {
  cy.visit(home, {
    onBeforeLoad(win) {
      win.localStorage.setItem('theme', 'light');
    },
  });
}

function injectAxe() {
  cy.readFile<string>('node_modules/axe-core/axe.min.js', 'utf8', { log: false }).then((source) => {
    cy.document().then((doc) => {
      const script = doc.createElement('script');
      script.textContent = source;
      doc.head.append(script);
    });
  });
}

function checkAccessibility() {
  cy.window()
    .then((win) => {
      const { axe } = win as typeof win & { axe: typeof axeCore };
      return axe.run(win.document, {
        runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
      });
    })
    .then(({ violations }) => {
      const errors = violations.flatMap(({ id, nodes }) =>
        nodes.map(({ target, failureSummary }) => ({ id, target, failureSummary })),
      );
      expect(errors, JSON.stringify(errors)).to.deep.equal([]);
    });
}

describe('Parcours recruteur', () => {
  it('sert le profil, les métadonnées et les projets dès la réponse HTML', () => {
    cy.request(home).then(({ body }) => {
      const doc = new DOMParser().parseFromString(body, 'text/html');
      expect(doc.documentElement.lang).to.equal('fr');
      expect(doc.querySelectorAll('h1')).to.have.length(1);
      expect(doc.querySelector('h1')?.textContent).to.contain('Mawiatou Bah');
      expect(doc.querySelector('base')?.getAttribute('href')).to.equal(new URL(home).pathname);
      expect(doc.querySelectorAll('#projets article')).to.have.length.at.least(3);
      expect(doc.querySelector('meta[name=description]')?.getAttribute('content')).to.include(
        'Lyon',
      );
      expect(doc.querySelector('#profile-schema')?.textContent).to.contain('Person');
    });
  });

  it('présente un portrait accessible dès l’accueil', () => {
    visitPortfolio();
    cy.get('#accueil img')
      .should('be.visible')
      .and('have.attr', 'alt', 'Portrait de Thierno Mawiatou Bah');
    cy.get('#accueil img').should('have.prop', 'naturalWidth').and('be.greaterThan', 0);
  });

  it('charge les polices locales et les illustrations', () => {
    visitPortfolio();
    cy.document().then(async (doc) => {
      for (const family of ['Inter', 'JetBrains Mono']) {
        const fonts = await doc.fonts.load(`16px "${family}"`);
        expect(fonts.length, family).to.be.greaterThan(0);
      }
    });
    cy.get<HTMLImageElement>('main img:not(dialog img)').should((images) => {
      for (const image of images) {
        expect(image.currentSrc.startsWith(home), image.currentSrc).to.equal(true);
        expect(image.naturalWidth, image.alt || image.src).to.be.greaterThan(0);
      }
    });
  });

  it('affiche les pictogrammes locaux sur la page', () => {
    visitPortfolio();
    cy.get<SVGSVGElement>('svg[aria-hidden=true]:visible').should((icons) => {
      for (const icon of icons) {
        const use = icon.querySelector('use')!;
        expect(use.getBBox().width, use.getAttribute('href')!).to.be.greaterThan(0);
      }
    });
  });

  it('suit le défilement manuel sans imposer de fragment à l’URL', () => {
    visitPortfolio();
    cy.scrollTo('bottom');
    cy.get('nav [aria-current]').should('have.attr', 'href', '#contact');
    cy.scrollTo('top');
    cy.get('nav [aria-current]').should('have.attr', 'href', '#accueil');
    cy.location('hash').should('equal', '');
  });

  it('rejoint les trois projets et revient à l’accueil', () => {
    visitPortfolio();
    cy.contains('a', 'Voir mes projets').click();
    cy.location('hash').should('equal', '#projets');
    cy.get('nav [aria-current]').should('have.attr', 'href', '#projets');
    for (const project of ['Coworking Booking', 'Monde de Dev', 'MicroCRM']) {
      cy.contains('#projets article h3', project).should('be.visible');
    }
    cy.get('footer a').click();
    cy.location('hash').should('equal', '#accueil');
    cy.window().its('scrollY').should('be.lessThan', 2);
  });

  it('ouvre et ferme le projet principal au clavier avec retour du focus', () => {
    visitPortfolio();
    injectAxe();
    cy.contains('a', 'Voir mes projets').click();
    cy.get('#projets').should('have.focus');
    cy.get('#projets article')
      .first()
      .should('contain', 'Monde de Dev')
      .find('button')
      .as('discover')
      .focus();
    cy.get('@discover').type('{enter}', { scrollBehavior: 'center' });
    cy.get('dialog[open]').as('details').should('be.visible');
    cy.get('@details').find('h2').should('have.text', 'Monde de Dev');
    cy.get('@details').find('button').should('have.focus');
    cy.get('@details').find('img').should('have.prop', 'naturalWidth').and('be.greaterThan', 0);
    checkAccessibility();
    cy.focused().type('{enter}', { scrollBehavior: false });
    cy.get('dialog[open]').should('not.exist');
    cy.get('@discover').should('have.focus');
  });

  it('associe chaque fiche mobile au bon dépôt et permet de la fermer', () => {
    cy.viewport(375, 812);
    visitPortfolio();
    for (const [name, repo] of [
      ['Monde de Dev', 'Monde-de-dev'],
      ['Coworking Booking', 'coworking'],
      ['MicroCRM', 'fullstack-devops-pipeline'],
    ] as const) {
      cy.contains('#projets article', name).find('button').click();
      cy.get('dialog[open]').within(() => {
        cy.get('h2').should('have.text', name);
        cy.contains('a', 'Code source').should(
          'have.attr',
          'href',
          'https://github.com/Thierno-224/' + repo,
        );
        if (repo === 'coworking') {
          cy.contains('a', 'Code du frontend Angular').should(
            'have.attr',
            'href',
            'https://github.com/Thierno-224/coworking-frontend',
          );
        }
        cy.get('button[aria-label="Fermer la fiche"]').click();
      });
      cy.get('dialog[open]').should('not.exist');
    }
  });

  for (const [width, height] of [
    [1024, 1366],
    [2560, 1440],
  ] as const) {
    it(`garde la bonne section active sur un écran de ${width} × ${height}`, () => {
      cy.viewport(width, height);
      visitPortfolio();
      cy.document().then((doc) => {
        doc.documentElement.style.scrollBehavior = 'auto';
      });
      cy.scrollTo('bottom');
      cy.get('nav [aria-current]').should('have.attr', 'href', '#contact');
      for (const hash of ['#projets', '#contact', '#projets']) {
        cy.get(`nav a[href="${hash}"]`).click({ scrollBehavior: false });
        cy.location('hash').should('equal', hash);
        cy.get('nav [aria-current]').should('have.attr', 'href', hash);
      }
      cy.reload();
      cy.get('nav [aria-current]').should('have.attr', 'href', '#projets');
    });
  }

  it('télécharge le vrai PDF et propose le même document en consultation', () => {
    visitPortfolio();
    cy.get('#accueil a[download]').click();
    cy.readFile<string>(Cypress.config('downloadsFolder') + '/' + filename, 'binary').should(
      'match',
      /^%PDF-/,
    );
    cy.get('#cv a[target=_blank]').should('have.attr', 'href', 'documents/' + filename);
    cy.get('#cv a[download]').should('have.attr', 'href', 'documents/' + filename);
  });

  it('propose les bonnes coordonnées pour contacter Thierno', () => {
    visitPortfolio();
    cy.get('nav a[href="#contact"]').click();
    cy.get('#contact a[href^="mailto:"]').should('have.attr', 'href', 'mailto:' + email);
    const github = 'https://github.com/Thierno-224';
    const linkedin = 'https://www.linkedin.com/in/thierno-mawiatou-bah-690796271/';
    cy.contains('#contact a', 'GitHub').should('have.attr', 'href', github);
    cy.contains('#contact a', 'LinkedIn').should('have.attr', 'href', linkedin);
    cy.get(`header a[href="${linkedin}"]`).should('be.visible');
  });

  it('confirme la copie de l’adresse de contact', () => {
    visitPortfolio();
    cy.window().then((win) => {
      cy.stub(win.navigator.clipboard, 'writeText').as('copy').resolves();
    });
    cy.get('button[aria-label="Copier l’adresse e-mail"]').click();
    cy.get('@copy').should('have.been.calledOnceWith', email);
    cy.get('#contact [role=status]').should('contain', 'Adresse copiée');
  });

  it('conserve le thème après rechargement et permet de revenir au mode clair', () => {
    visitPortfolio();
    cy.get('button[aria-label="Activer le mode sombre"]').click();
    cy.get('html').should('have.attr', 'data-theme', 'dark');
    cy.reload();
    cy.get('html').should('have.attr', 'data-theme', 'dark');
    cy.get('button[aria-label="Activer le mode clair"]').click();
    cy.get('html').should('have.attr', 'data-theme', 'light');
  });

  it('gère le menu mobile au clavier et après un changement de section', () => {
    cy.viewport(375, 812);
    visitPortfolio();
    cy.get('button[aria-controls=navigation]').as('menu').click();
    cy.get('@menu').should('have.attr', 'aria-expanded', 'true');
    cy.get('nav').should('be.visible');
    cy.get('body').type('{esc}');
    cy.get('@menu').should('be.focused').and('have.attr', 'aria-expanded', 'false');
    cy.get('@menu').click();
    cy.contains('nav a', 'Compétences').click();
    cy.location('hash').should('eq', '#competences');
    cy.get('nav').should('not.be.visible');
    cy.get('#competences').should('have.focus');
  });

  for (const width of [320, 390, 768, 1024, 1440]) {
    it(`respecte la largeur disponible à ${width} px`, () => {
      cy.viewport(width, 850);
      visitPortfolio();
      cy.document().then((doc) => doc.fonts.ready);
      cy.document().should((doc) =>
        expect(doc.documentElement.scrollWidth).to.equal(doc.documentElement.clientWidth),
      );
    });
  }

  it('vérifie l’accessibilité des deux thèmes avec axe', () => {
    visitPortfolio();
    injectAxe();
    checkAccessibility();
    cy.get('button[aria-label="Activer le mode sombre"]').click();
    cy.get('html').should('have.attr', 'data-theme', 'dark');
    checkAccessibility();
  });
});
