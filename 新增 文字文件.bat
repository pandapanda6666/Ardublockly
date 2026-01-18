@echo off
setlocal enabledelayedexpansion

title Git 帳號資訊修正工具
echo 正在準備修正 Git 設定...
echo ---------------------------------------

:: 1. 修正遠端倉庫網址
echo [步驟 1] 更新倉庫網址
echo 如果網址沒錯，請直接按 Enter 跳過
set /p new_url="請輸入正確的 GitHub 倉庫網址 (或直接按 Enter): "
if not "!new_url!"=="" (
    git remote set-url origin !new_url!
    echo [成功] 遠端網址已更新。
)

:: 2. 修正使用者名稱
echo.
echo [步驟 2] 更新使用者名稱 (全域設定)
set /p new_name="請輸入正確的 GitHub 使用者名稱: "
git config --global user.name "!new_name!"

:: 3. 修正 Email
echo.
echo [步驟 3] 更新電子郵件 (全域設定)
set /p new_email="請輸入正確的 GitHub 電子郵件: "
git config --global user.email "!new_email!"

echo ---------------------------------------
echo [完成] 設定已更新！現在你可以重新執行原本的上傳腳本了。
echo.
echo 版權所有 c 2026 PandaPanda的AI日常 All Rights Reserved.
echo 重新導向: https://pandapanda6666.github.io
echo ---------------------------------------

pause