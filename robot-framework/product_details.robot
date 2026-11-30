*** Settings ***
Documentation     TS-PROD-01 / TC-PROD-01: View product details and add to cart
...               Verifies that the product details page shows the correct product
...               and that adding to cart from the details page updates the cart.
Library           SeleniumLibrary
Test Setup        Open Swag Labs And Log In
Test Teardown     Close Browser

*** Variables ***
${URL}              https://www.saucedemo.com/
${BROWSER}          chrome
${USERNAME}         standard_user
${PASSWORD}         secret_sauce
${PRODUCT_NAME}     Sauce Labs Backpack
${PRODUCT_PRICE}    $29.99

*** Test Cases ***
TS-PROD-01 View Product Details And Add To Cart
    [Documentation]    Owner: Ji Choi. Priority: Medium. Technique: Use case.
    [Tags]    TS-PROD-01    product-details
    # Step 1: Open the product details page
    Open Product Details    ${PRODUCT_NAME}
    # Step 2: Correct name and price are shown
    Product Details Should Be Shown    ${PRODUCT_NAME}    ${PRODUCT_PRICE}
    # Step 3: Add to cart from the details page
    Click Button    css:[data-test="add-to-cart"]
    # Expected: badge shows 1 and the button changes to Remove
    Element Text Should Be    css:[data-test="shopping-cart-badge"]    1
    Element Text Should Be    css:[data-test="remove"]    Remove
    # Step 4: Back to products, the item is still in the cart
    Click Button    css:[data-test="back-to-products"]
    Element Text Should Be    css:[data-test="title"]    Products
    Element Text Should Be    css:[data-test="shopping-cart-badge"]    1

*** Keywords ***
Open Swag Labs And Log In
    Open Browser    ${URL}    ${BROWSER}
    Input Text      css:[data-test="username"]    ${USERNAME}
    Input Password  css:[data-test="password"]    ${PASSWORD}
    Click Button    css:[data-test="login-button"]
    Wait Until Element Is Visible    css:[data-test="inventory-list"]

Open Product Details
    [Arguments]    ${name}
    Click Element    xpath://div[@data-test="inventory-item-name" and text()="${name}"]
    Wait Until Element Is Visible    css:[data-test="inventory-item-name"]

Product Details Should Be Shown
    [Arguments]    ${name}    ${price}
    Element Text Should Be    css:[data-test="inventory-item-name"]     ${name}
    Element Text Should Be    css:[data-test="inventory-item-price"]    ${price}