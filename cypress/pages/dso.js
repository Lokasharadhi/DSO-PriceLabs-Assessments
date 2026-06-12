class DSO {
    locators = {
        listingSearchBar: () => cy.get('#mc-search-listing', {timeout: 10000}),
        moreOptionBtn: (listing) => cy.contains(listing).parent().next().find('button'),
        addOverridesBtn: () => cy.get("button[qa-id*='dso-add']"),
        calendarHeader: () => cy.get('[qa-id*="mc-date-header"]'),
        overriddenDate: (index) => cy.get(`.pricing-cell[data-col-index='${index + 2}'] span[qa-id*='mc-dso-band']`),
        tooltip: () => cy.xpath("//*[contains(@qa-id,'mc-dso-band')]/following-sibling::*//*[contains(@qa-id,'price-tooltip')]"),
        tootTipWindow: () => cy.get("[qa-id='reasons-tooltip']"),
        finalPrice: () => cy.xpath("//*[@qa-id='price-band']//*[text()='Final']/following-sibling::p"),

        dsoDialog: () => cy.get('[role="dialog"][id*="dso-modal"]'),
        datePicker: () => cy.get("[id*='dso-modal'] #date-picker-default-range"),
        monthAndYearSelectionBth: () => cy.get("[qa-id='month-header-menu-button']"),
        targetMonthAndYearLocator: (month, year) => cy.xpath(`//button/*[text()='${month} ${year}']`),
        targetDate: (month, date, year) => cy.get(`[aria-label*='${month} ${date}, ${year}']`),

        finalPriceType: (finalPriceType) => cy.get(`[qa-id*='dso'] [value='${finalPriceType}']`),
        priceField: () => cy.get("[qa-id='dso-price']"),
        addDsoBtn: () => cy.get("[qa-id='add-dso-button']"),
        updateDsoBtn: () => cy.get("[qa-id='update-dso']"),

        errorMsg: () => cy.get("p[qa-id='dso-price-error']")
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

    getDsoBandInCalendarGrid(year, formattedDate, formattedMonth) {
        return this.locators.calendarHeader().then(($els) => {
            return [...$els].findIndex(el => el.getAttribute('qa-id') === `mc-date-header-${year}-${formattedMonth}-${formattedDate}`)
        })
    }

    clickDsoAddedDate (year, formattedDate, formattedMonth) {
        this.getDsoBandInCalendarGrid(year, formattedDate, formattedMonth).then(index => {
            this.locators.overriddenDate(index).first().click();
        })
    }

    clickUpdateDsoBtn () {
        this.locators.updateDsoBtn().click();
    }

    getDsoErrorMsg () {
        return this.locators.errorMsg();
    }

    hoverOverTheTooltip () {
        this.locators.tooltip().invoke('show');
        return this.locators.tooltip();
    }

    getToolTipWindow () {
        return this.locators.tootTipWindow();
    }

    getFinalPrice () {
        return this.locators.finalPrice();
    }
}

export default new DSO();