@echo off
title BURGER 11 - GitHub Repository Push
color 0A
set "PATH=C:\Users\LENOVO\AppData\Local\Programs\Git\bin;C:\Users\LENOVO\AppData\Local\Programs\Git\cmd;C:\Users\LENOVO\AppData\Local\Programs\Git\mingw64\bin;%PATH%"

echo =====================================================================
echo           BURGER 11 - OFFICIAL RESTAURANT OS PUSH TO GITHUB          
echo =====================================================================
echo.
echo Target Repository:
echo   https://github.com/infoagenticscope-ux/BURGER11.git
echo.
echo Current Local Branch: main
echo Status: Codebase, UI, POS, KDS, & Owner Profile fully committed.
echo.
echo =====================================================================
echo Option 1: Standard Push (Will open Browser / GitHub Sign-in)
echo Option 2: Enter GitHub Personal Access Token (PAT)
echo =====================================================================
echo.
set /p TOKEN="Press ENTER for standard login, OR paste your GitHub Token: "

if "%TOKEN%"=="" (
    echo.
    echo [*] Pushing with standard Git Credential Manager...
    git push -u origin main
) else (
    echo.
    echo [*] Pushing with provided authentication token...
    git push -u https://%TOKEN%@github.com/infoagenticscope-ux/BURGER11.git main
)

echo.
echo =====================================================================
if %ERRORLEVEL% EQU 0 (
    echo [SUCCESS] Code successfully pushed to GitHub!
) else (
    echo [NOTICE] If sign-in failed, make sure you have write access to
    echo infoagenticscope-ux/BURGER11 or generate a GitHub Personal Access Token
    echo from: https://github.com/settings/tokens (with 'repo' scope).
)
echo =====================================================================
echo.
pause
