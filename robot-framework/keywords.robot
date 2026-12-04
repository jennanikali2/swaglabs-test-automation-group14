
*** Settings ***
Library    Browser
Resource   ../variables/variables.robot

*** Keywords ***
Open Swag Labs
    New Browser    chromium    headless=False
    New Page    ${URL}

Login With Credentials
    [Arguments]    ${username}    ${password}
    Fill Text    id=user-name    ${username}
    Fill Text    id=password    ${password}
    Click    id=login-button

Verify Products Page
    ${title}=    Get Text    .title
    Should Be Equal    ${title}    Products

Close Swag Labs
    Close Browser
