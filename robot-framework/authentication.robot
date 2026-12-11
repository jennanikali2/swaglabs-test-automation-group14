
*** Settings ***
Resource    keywords.robot

*** Test Cases ***
TC-AUTH-01 Successful Login
    Open Swag Labs
    Login With Credentials    ${USERNAME}    ${PASSWORD}
    Verify Products Page
    Close Swag Labs


TC-AUTH-02 Locked Out User
    Open Swag Labs
    Login With Credentials    ${LOCKED_USER}    ${PASSWORD}
    Wait Until Page Contains Element    css=[data-test="error"]    timeout=10s
    ${error}=    Get Text    css=[data-test="error"]
    Should Be Equal    ${error}    Epic sadface: Sorry, this user has been locked out.
    Close Swag Labs
