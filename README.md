### Test cases – Swag Labs (saucedemo.com)

## Group Introduction 
Course / assignment : Test Plan for the Project – Group Work (Group 14)
Group members: Riku Papinniemi · Jenna Nikali · Ji Choi

## Application Under Test
https://www.saucedemo.com/

## Objectives
- Verify critical user journeys
- Create repeatable automated tests
- Compare Robot Framework and Playwright

## Test scope (Test Plan, section 3)

The scope covers the main workflows a shopper uses to log in, find a product and complete a purchase, because a failure there would stop the user from buying. Testing is done through the user interface, in the browser, as both manual and automated functional tests.

| Area | In scope |
|---|---|---|
| Authentication | Login, logout, locked-out user, invalid credentials, empty fields | 
| Product list and sorting | Sort by name and by price |
| Product details | Open details page, add to cart from details, back to products |
| Shopping cart | Add, remove, badge count, cart contents, continue shopping | 
| Checkout | Required fields, overview totals, finish, confirmation | 
| Data / state management | Reset App State, cart kept after page refresh | 

## Test scenarios (Test Plan, section 7)

The plan covers 11 scenarios: 6 High, 4 Medium and 1 Low priority. Each scenario ID is also used in the test names in this repository, so every automated test can be traced back to the Test Plan. The full purchase journey (TS-E2E-01) is automated in both tools so the two approaches can be compared.

| ID | Scenario | Area | Priority | Technique | Technology | Owner |
|---|---|---|---|---|---|---|
| TS-AUTH-01 | Successful login with valid user | Authentication | High | EP | Robot Framework | Riku Papinniemi |
| TS-AUTH-02 | Login rejected for locked-out user | Authentication | High | EP | Robot Framework | Riku Papinniemi |
| TS-AUTH-03 | Login with invalid or empty credentials | Authentication | High | EP | Playwright | Riku Papinniemi |
| TS-AUTH-04 | Logout returns to login page; inventory page no longer accessible | Authentication | Medium | State transition | Playwright | Riku Papinniemi |
| TS-SORT-01 | Sort products by price and by name | Sorting | Medium | EP | Robot Framework | Jenna Nikali |
| TS-PROD-01 | View product details and add to cart | Product details | Medium | Use case | Robot Framework | Ji Choi |
| TS-CHK-01 | Checkout form validation | Checkout | High | Decision table | Playwright | Ji Choi |
| TS-CHK-02 | Order total and tax are correct | Checkout | High | Use case | Playwright | Ji Choi |
| TS-DATA-01 | Reset App State clears the cart | Data management | Low | State transition | Playwright | Jenna Nikali |
| TS-E2E-01 | Complete purchase from login to confirmation | End-to-end | High | Use case | Both | All (Robot Framework: Riku, Playwright: Ji) |
| TS-USER-01 | Special test users (`problem_user`, `error_user`) show known defects | Special users | Medium | Error guessing | Playwright | Jenna Nikali |

*EP = equivalence partitioning*

## Tools
- Robot Framework
- Playwright
- GitHub

## Branches
- Everyone has own branch where you can see commits


