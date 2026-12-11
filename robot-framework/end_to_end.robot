
*** Settings ***
Resource    keywords.robot

*** Test Cases ***
TC-E2E-01 Complete Purchase Journey
    Open Swag Labs
    Login With Credentials    ${USERNAME}    ${PASSWORD}
    Verify Products Page

    Click Element    id=add-to-cart-sauce-labs-backpack
    Click Element    class=shopping_cart_link

    Wait Until Page Contains Element    class=inventory_item_name    timeout=10s
    Wait Until Element Is Visible    class=inventory_item_name    timeout=10s
    ${product}=    Get Text    class=inventory_item_name
    Should Be Equal    ${product}    Sauce Labs Backpack

    Click Element    id=checkout
    Input Text    id=first-name    Riku
    Input Text    id=last-name    Papinniemi
    Input Text    id=postal-code    00100
    Click Element    id=continue

    Click Element    id=finish
    Wait Until Element Is Visible    class=complete-header    timeout=10s
    ${message}=    Get Text    class=complete-header
    Should Be Equal    ${message}    Thank you for your order!

    Close Swag Labs
