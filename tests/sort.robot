*** Settings ***
Library    SeleniumLibrary

*** Test Cases ***
Sort Products By Name
    Open Browser    https://www.saucedemo.com    chrome
    Input Text    id=user-name    standard_user
    Input Text    id=password    secret_sauce
    Click Button    id=login-button

    Wait Until Page Contains    Products    timeout=10s

    Select From List By Label
    ...    css=.product_sort_container
    ...    Name (A to Z)

    Page Should Contain    Sauce Labs Backpack

    Close Browser

    Invalid Login
    Open Browser    https://www.saucedemo.com    chrome

    Input Text    id=user-name    wrong_user
    Input Text    id=password    wrong_password
    Click Button    id=login-button

    Page Should Contain    Epic sadface

    Close Browser