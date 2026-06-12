///<reference types="Cypress"/>

describe('API Test Suite', () => {

    it('Expired Auth Token Test', () => {
        cy.request(
            {
                url: "https://app.pricelabs.co/api/listings",
                method: 'GET',
                failOnStatusCode: false,
                headers: {
                    Authorization: 'Bearer InvalidToken',
                    'Content-Type': 'application/json',
                },
                qs: {
                    start: 41,
                    limit: 40,
                    start_date: '2026-06-12',
                    end_date: '2026-12-08',
                    cacheBuster: 1781244321730,
                    page: 1,
                    exclude_reasons_json: true,
                    page_size: 160,
                    listingCount: 229
                }
            }).then((response) => {
                // expect(response.status).to.be.oneOf([200, 401, 403])
                cy.log(JSON.stringify(response.body))
            })
    })

    it('invalid playload', () => {
        cy.request({
            method: 'POST',
            url: 'https://app.pricelabs.co/api/add_custom_pricing',
            failOnStatusCode: false,
            headers: {
                Authorization: 'Bearer Token',
                'Content-Type': 'application/json',
            },
            body: {
                actualEndDate:12,
                actualStartDate: 13,
                basePrice: 'i'
            }
        }).then((response) => {
            // expect(response.status).to.be.eq(422);
            cy.log((JSON.stringify(response.body)));
        })
    })
})  