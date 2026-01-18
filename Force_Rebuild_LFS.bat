@echo off
setlocal enabledelayedexpansion

title GitHub LFS 紀錄重構工具
echo 正在徹底重置 Git 紀錄以解決大檔案問題...
echo ---------------------------------------

:: 1. 刪除舊的 Git 紀錄 (這是最徹底的方法)
if exist ".git" (
    echo [正在刪除] 舊的 Git 本地紀錄...
    rd /s /q .git
)

:: 2. 重新初始化
git init
git lfs install

:: 3. 重新設定 LFS 追蹤
echo [正在設定] LFS 追蹤清單...
git lfs track "*.exe"
git lfs track "*.jar"
git lfs track "*.log"
git add .gitattributes

:: 4. 重新連結遠端倉庫
git remote add origin https://github.com/pandapanda6666/Ardublockly.git
git branch -M main

:: 5. 加入所有檔案並 Commit
echo [正在打包] 正在準備檔案，這會強制使用 LFS 處理大檔案...
git add .
set commit_msg=Clean Initial Commit with LFS %date%
git commit -m "!commit_msg!"

:: 6. 強制推送到 GitHub
echo [正在上傳] 正在強制推送到 GitHub...
echo 注意：這會覆蓋遠端所有紀錄，確保 GitHub 上沒有其他人的重要資料。
git push -u origin main --force

echo ---------------------------------------
if %errorlevel% equ 0 (
    echo [成功] 紀錄已重構，檔案已成功透過 LFS 送達 GitHub！
) else (
    echo [失敗] 請確認網路是否穩定，或 GitHub 空間是否足夠。
)

echo ---------------------------------------
echo 版權所有  2026 PandaPanda的AI日常 All Rights Reserved.
echo 重新導向: https://pandapanda6666.github.io
echo ---------------------------------------

pause