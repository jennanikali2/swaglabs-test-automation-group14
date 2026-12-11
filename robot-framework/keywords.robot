
*** Settings ***
Library    SeleniumLibrary
Resource   variables.robot

*** Keywords ***
Open Swag Labs
    Open Browser    ${URL}    chrome
    Maximize Browser Window

Login With Credentials
    [Arguments]    ${username}    ${password}
    Input Text    id=user-name    ${username}
    Input Text    id=password    ${password}
    Click Element    id=login-button

Verify Products Page
    Wait Until Element Is Visible    class=title
    ${title}=    Get Text    class=title
    Should Be Equal    ${title}    Products

Close Swag Labs
    Close Browser
