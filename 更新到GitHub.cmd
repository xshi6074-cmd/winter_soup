@echo off
setlocal
pushd "%~dp0" || exit /b 1

set "branch="
for /f "delims=" %%B in ('git branch --show-current') do set "branch=%%B"
if not "%branch%"=="codex/winter-solstice" (
    echo Open this folder on the codex/winter-solstice branch first.
    goto failed
)

set "remote="
for /f "delims=" %%R in ('git config --get branch.codex/winter-solstice.remote') do set "remote=%%R"
if not defined remote (
    echo Set the upstream for codex/winter-solstice first.
    goto failed
)

git add -A -- . || goto failed
git diff --cached --quiet --
if errorlevel 2 goto failed
if errorlevel 1 (
    git commit -m "Update winter solstice activity" || goto failed
)

git push "%remote%" HEAD:refs/heads/codex/winter-solstice || goto failed
echo Update complete.
popd
pause
exit /b 0

:failed
echo Update failed. See the message above for details.
popd
pause
exit /b 1
