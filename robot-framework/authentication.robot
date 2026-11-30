
*** Settings ***
Resource    ../resources/keywords.robot

*** Test Cases ***
TC-AUTH-01 Successful Login
    Open Swag Labs
    Login With Credentials    ${USERNAME}    ${PASSWORD}
    Verify Products Page
    Close Swag Labs

TC-AUTH-02 Locked Out User
    Open Swag Labs
    Login With Credentials    ${LOCKED_USER}    ${PASSWORD}
    ${error}=    Get Text    [data-test="error"]
    Should Be Equal    ${error}    Epic sadface: Sorry, this user has been locked out.
    Close Swag Labs

