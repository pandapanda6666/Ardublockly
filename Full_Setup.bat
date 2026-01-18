@echo off
setlocal enabledelayedexpansion

title GitHub 大檔案排除與上傳工具
echo 正在處理大檔案問題...
echo ---------------------------------------

:: 1. 建立 .gitignore 檔案來排除大檔案
echo *.exe > .gitignore
echo *.log >> .gitignore
echo *.jar >> .gitignore
echo .gitignore 檔案已建立，將自動忽略 exe, log 和 jar 檔案。

:: 2. 撤銷之前的錯誤 commit (回到上一步，但保留檔案)
git reset --soft HEAD~1

:: 3. 重新加入檔案 (這一次會根據 .gitignore 排除大檔案)
echo 正在重新掃描檔案 (已排除大型檔案)...
git add .

:: 4. 重新 Commit
set commit_msg=Initial commit without large files %date%
git commit -m "!commit_msg!"

:: 5. 執行推送到 GitHub
echo 正在嘗試推送到 GitHub (main 分支)...
git push -u origin main

echo ---------------------------------------
if %errorlevel% equ 0 (
    echo [成功] 檔案已成功同步至 GitHub (已自動排除過大檔案)！
) else (
    echo [失敗] 仍然上傳失敗，請確認是否還有其他超大檔案。
)

echo ---------------------------------------
echo 版權所有  2026 PandaPanda的AI日常 All Rights Reserved.
echo 重新導向: https://pandapanda6666.github.io
echo ---------------------------------------

pause