*** Settings ***
Resource    ../resources/keywords.robot

*** Test Cases ***
TC-E2E-01 Complete Purchase Journey
    Open Swag Labs

    # Log in
    Login With Credentials    ${USERNAME}    ${PASSWORD}
    Verify Products Page

    # Add a product to the cart
    Click    id=add-to-cart-sauce-labs-backpack
    Click    .shopping_cart_link

    # Verify the cart
    ${product}=    Get Text    .inventory_item_name
    Should Be Equal    ${product}    Sauce Labs Backpack

    # Start checkout
    Click    id=checkout
    Fill Text    id=first-name    Riku
    Fill Text    id=last-name    Papinniemi
    Fill Text    id=postal-code    00100
    Click    id=continue

    # Finish the purchase
    Click    id=finish
    ${message}=    Get Text    .complete-header
    Should Be Equal    ${message}    Thank you for your order!

    Close Swag Labs