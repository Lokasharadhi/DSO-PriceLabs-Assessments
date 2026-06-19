///<reference types="Cypress"/>
import dso from '../pages/dso';
import negativeTestData from '../fixtures/negative-testData.json'

describe('UI Test Cases', () => {
  let listing;
  let startDate;
  let startMonth;
  let startYear;
  let endDate;
  let endMonth;
  let endYear;
  let newFinalPriceType;
  let newFinalPrice;
  let updatedNewFinalPriceType;
  let updatedNewFinalPrice;
  let e2eNewPriceType;
  let e2eNewPrice;

  let formattedDate;
  let formattedMonth;

  beforeEach(() => {
    cy.login();
    cy.intercept('GET', '**/api/listings?start**').as('listings');
    cy.visit(Cypress.env('multicalendarPageUrl'));

    dso.closeRecommendationsPopUp();

    cy.fixture('dso-data').then((data) => {
      listing = data.listing;
      startDate = data.startDate;
      startMonth = data.startMonth;
      startYear = data.startYear;
      endDate = data.endDate;
      endMonth = data.endMonth;
      endYear = data.endYear;
      newFinalPriceType = data.newFinalPriceType;
      newFinalPrice = data.newFinalPrice;
      updatedNewFinalPriceType = data.updatedNewFinalPriceType;
      updatedNewFinalPrice = data.updatedNewFinalPrice;
      e2eNewPriceType = data.e2eNewPriceType;
      e2eNewPrice = data.e2eNewPrice;

      formattedDate = (date = startDate) => {
        return String(parseInt(date.match(/\d+/)[0], 10)).padStart(2, '0');
      }
      formattedMonth = String(new Date(`${startMonth} 1, 2026`).getMonth() + 1).padStart(2, '0');

      cy.intercept('GET', `**/api/listings?search_query=**`).as('listingSearchRslt');
    })
  })

  it('Create DSO values for a single date', () => {
    dso.clickOnMoreOptionsOnListing(listing, '@listingSearchRslt');
    cy.intercept('POST', '**/api/add_custom_pricing').as('updatePrice');

    dso.clickAddOverrides().should('be.visible');
    dso.selectDate(startYear, startMonth, startDate, endYear, endMonth, endDate);
    dso.selectFinalPriceType(newFinalPriceType);
    dso.enterFinalPrice(newFinalPrice);
    dso.clickAddDsoBtn();

    cy.wait('@updatePrice').its('response.statusCode').should('eq', 200);
    dso.getDateIndexInCalendarGrid(startYear, formattedDate(), formattedMonth).then(index => {
      dso.locators.overriddenDate(index).should('be.visible');
    });
    cy.contains(`${newFinalPrice} ${newFinalPriceType === 'percent' ? '%' : '$'}`).should('exist');
  })

  it('Update DSO values for a single date', () => {
    dso.searchListing(listing, '@listingSearchRslt');
    cy.intercept('POST', '**/api/add_custom_pricing').as('updatePrice');

    dso.clickDsoAddedDate(startYear, formattedDate(), formattedMonth);
    dso.locators.dsoDialog().should('be.visible');
    dso.selectFinalPriceType(updatedNewFinalPriceType);
    dso.enterFinalPrice(updatedNewFinalPrice);
    dso.clickUpdateDsoBtn();
    cy.wait('@updatePrice').its('response.statusCode').should('eq', 200);
    cy.contains(`${updatedNewFinalPrice} ${updatedNewFinalPriceType === 'percent' ? '%' : '$'}`).should('exist');
  })

  it('E2E validation of Final Price', () => {
    dso.searchListing(listing, '@listingSearchRslt');
    cy.intercept('POST', '**/api/add_custom_pricing').as('updatePrice');

    dso.clickDsoAddedDate(startYear, formattedDate(), formattedMonth);
    dso.locators.dsoDialog().should('be.visible');
    dso.selectFinalPriceType(e2eNewPriceType);
    dso.enterFinalPrice(e2eNewPrice);
    dso.clickUpdateDsoBtn();
    cy.wait('@updatePrice').its('response.statusCode').should('eq', 200);
    cy.contains(`${e2eNewPrice} ${e2eNewPriceType === 'percent' ? '%' : '$'}`).should('exist');
    dso.getDateIndexInCalendarGrid(startYear, formattedDate(), formattedMonth).then(index => {
      dso.locators.overriddenDate(index).should('be.visible');
      dso.hoverOverTheTooltip(index).then(($el) => {
        cy.wrap($el).trigger('mouseover');
        dso.getToolTipWindow().should('be.visible');
        dso.getOverridenValue().should('be.visible').and('contain.text', e2eNewPrice);
      })
    })
  })

  negativeTestData.forEach(negativeData => {
    it(`Negative Test for ${negativeData.priceType} price type`, () => {
      dso.searchListing(listing, '@listingSearchRslt');

      dso.clickDsoAddedDate(startYear, formattedDate(), formattedMonth);
      dso.locators.dsoDialog().should('be.visible');
      dso.selectFinalPriceType(negativeData.priceType);
      dso.enterFinalPrice(negativeData.value);
      dso.clickUpdateDsoBtn();
      dso.getDsoErrorMsg().should('have.text', negativeData.errorMsg);
    })
  })

  it('Update DSO values for date range', () => {
    startDate = '20th';
    endDate = '21st';
    dso.searchListing(listing, '@listingSearchRslt');
    cy.intercept('POST', '**/api/add_custom_pricing').as('updatePrice');

    dso.clickDsoAddedDate(startYear, formattedDate(), formattedMonth);
    dso.locators.dsoDialog().should('be.visible');
    dso.selectDate(startYear, startMonth, startDate, endYear, endMonth, endDate);
    dso.selectFinalPriceType(updatedNewFinalPriceType);
    dso.enterFinalPrice(updatedNewFinalPrice);
    dso.clickUpdateDsoBtn();

    dso.clickUpdateInConfirmationWindow();
      cy.wait('@updatePrice').its('response.statusCode').should('eq', 200);
    cy.contains(`${updatedNewFinalPrice} ${updatedNewFinalPriceType === 'percent' ? '%' : '$'}`).should('exist');
  })

  it('Drag and Drop with calendar grid', () => {
    startDate = '20th'
    endDate = '22nd'
    let startIndex;
    let endIndex;

    dso.searchListing(listing, '@listingSearchRslt');
    cy.intercept('POST', '**/api/add_custom_pricing').as('updatePrice');

    dso.getDateIndexInCalendarGrid(startYear, formattedDate(), formattedMonth).then(index => {
      startIndex = index
    })

    dso.getDateIndexInCalendarGrid(startYear, formattedDate(endDate), formattedMonth).then(index => {
      endIndex = index;
    })

    cy.then(() => {
      dso.getCalendarCell(startIndex).should('have.length', 1).trigger('mousedown', {button: 0});
      dso.getCalendarCell(endIndex).trigger('mousemove').trigger('mouseup');

      dso.locators.dsoDialog().should('be.visible');

      dso.getDsoDateField('start').should('have.text', `${startMonth.substring(0,3)} ${formattedDate()}, ${startYear}`);
      dso.getDsoDateField('end').should('have.text', `${endMonth.substring(0,3)} ${formattedDate(endDate)}, ${endYear}`);
      dso.selectFinalPriceType(updatedNewFinalPriceType);
      dso.enterFinalPrice(updatedNewFinalPrice);
      dso.clickAddDsoBtn();

      dso.clickUpdateInConfirmationWindow();
      cy.contains(`${updatedNewFinalPrice} ${updatedNewFinalPriceType === 'percent' ? '%' : '$'}`).should('exist');
    })
  })
})