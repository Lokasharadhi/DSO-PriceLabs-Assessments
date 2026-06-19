class DSO {
    locators = {
        body: () => cy.get('body'),
        recommendationCloseBtn: () => cy.get('#recommendations-closed', {timeout: 10000}),

        listingSearchBar: () => cy.get('#mc-search-listing', {timeout: 10000}),
        moreOptionBtn: (listing) => cy.contains(listing).parent().next().find('button'),
        addOverridesBtn: () => cy.get("button[qa-id*='dso-add']"),
        calendarHeader: () => cy.get('[qa-id*="mc-date-header"]'),
        calendarCell: (index) => cy.get(`[data-col-index='${index + 2}']`),
        overriddenDate: (index) => cy.get(`.pricing-cell[data-col-index='${index + 2}'] span[qa-id*='mc-dso-band']`),
        tooltip: (index) => cy.xpath(`(//*[contains(@qa-id,'mc-dso-band')]/following-sibling::*//*[contains(@qa-id,'price-tooltip')])[${index-2}]`, {timeout: 8000}),
        tootTipWindow: () => cy.get("[qa-id='reasons-tooltip']"),
        finalPrice: () => cy.xpath("//*[@qa-id='price-band']//*[text()='Final']/following-sibling::p"),

        dsoDialog: () => cy.get('[role="dialog"][id*="dso-modal"]'),
        datePicker: () => cy.get("[id*='dso-modal'] #date-picker-default-range"),
        monthAndYearSelectionBth: () => cy.get("[qa-id='month-header-menu-button']"),
        targetMonthAndYearLocator: (month, year) => cy.xpath(`//button/*[text()='${month} ${year}']`),
        targetDate: (month, date, year) => cy.get(`[aria-label*='${month} ${date}, ${year}']`),
        dsoDateField: (type) => cy.get(`[qa-id='dso-modal-date-range-picker'] [qa-id*='calendar-${type}']`),

        finalPriceType: (finalPriceType) => cy.get(`[qa-id*='dso'] [value='${finalPriceType}']`),
        priceField: () => cy.get("[qa-id='dso-price']"),
        addDsoBtn: () => cy.get("[qa-id='add-dso-button']"),
        updateDsoBtn: () => cy.get("[qa-id='update-dso']"),

        errorMsg: () => cy.get("p[qa-id='dso-price-error']"),

        updateConfirmationWindow: ($el) => $el.find("[qa-id='dso-warning-modal-title']", {timeout: 5000}),
        updateConfirmationBtn: () => cy.get("[qa-id*='confirmation-update']"),

        overriddenValue: () => cy.get("[qa-id='Date Override (Listing)-percent']")
    }

    closeRecommendationsPopUp () {
        this.locators.body().then(() => {
            this.locators.recommendationCloseBtn().click();
        })
    }

    clickOnMoreOptionsOnListing(listing, interceptWait) {
        this.locators.listingSearchBar().type(listing).then(() => {
            cy.wait(interceptWait).its('response.statusCode').should('eq', 200);
            this.locators.moreOptionBtn(listing).click();
        })
    }

    searchListing(listing, interceptWait) {
        this.locators.listingSearchBar().type(listing).then(() => {
            cy.wait(interceptWait).its('response.statusCode').should('eq', 200);
        })
    }

    clickAddOverrides() {
        this.locators.addOverridesBtn().click();
        return this.locators.dsoDialog();
    }

    selectDate(startYear, startMonth, startDate, endYear, endMonth, endDate) {
        this.locators.datePicker().click();
        this.locators.monthAndYearSelectionBth().click();
        this.locators.targetMonthAndYearLocator(startMonth, startYear).click();
        this.locators.targetDate(startMonth, startDate, startYear).click();

        this.locators.monthAndYearSelectionBth().click();
        this.locators.targetMonthAndYearLocator(endMonth, endYear).click();
        this.locators.targetDate(endMonth, endDate, endYear).click();
    }

    selectFinalPriceType(type) {
        this.locators.finalPriceType(type).click({force: true});
    }

    enterFinalPrice(price) {
        this.locators.priceField().clear().type(0+price);
    }

    clickAddDsoBtn() {
        this.locators.addDsoBtn().click();
    }

    getDateIndexInCalendarGrid(year, formattedDate, formattedMonth) {
        return this.locators.calendarHeader().then(($els) => {
            return [...$els].findIndex(el => el.getAttribute('qa-id') === `mc-date-header-${year}-${formattedMonth}-${formattedDate}`)
        })
    }

    clickDsoAddedDate (year, formattedDate, formattedMonth) {
        this.getDateIndexInCalendarGrid(year, formattedDate, formattedMonth).then(index => {
            this.locators.overriddenDate(index).first().click();
        })
    }

    clickUpdateDsoBtn () {
        this.locators.updateDsoBtn().click();
    }

    getDsoErrorMsg () {
        return this.locators.errorMsg();
    }

    hoverOverTheTooltip (index) {
        this.locators.tooltip(index).should('be.visible');
        this.locators.tooltip(index).invoke('show');
        return this.locators.tooltip(index);
    }

    getToolTipWindow () {
        return this.locators.tootTipWindow();
    }

    getFinalPrice () {
        return this.locators.finalPrice();
    }

    getOverridenValue() {
        return this.locators.overriddenValue();
    }

    getCalendarCell (index) {
        return this.locators.calendarCell(index);
    }

    getDsoDateField (type) {
        return this.locators.dsoDateField(type);
    }

    clickUpdateInConfirmationWindow() {
        this.locators.body().then(($body) => {
            if (this.locators.updateConfirmationWindow($body).length) {
                this.locators.updateConfirmationBtn().click();
            }
        })
    }
}

export default new DSO();