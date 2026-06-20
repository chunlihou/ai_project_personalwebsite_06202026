# 個人品牌網頁：GitHub Pages 雲端部署與手機分享指引

本網頁已確定採用 **GitHub Pages** 作為正式的雲端部署與發布方案。GitHub Pages 是一項完全免費、高效能且由 GitHub 官方託管的靜態網頁發布服務，能讓您取得一個永久的公開 `https` 網址，非常方便手機直接觀看與社群分享。

以下是完整的部署操作步驟與防呆設定，確保別人點擊您的網址時，能直接看到渲染好的網頁，而不是程式原始碼。

---

## 🚀 步驟一：將程式碼上傳至 GitHub

1. **登入 GitHub**：
   * 造訪 [GitHub 官方網站](https://github.com/) 並登入（若無帳號請先免費註冊）。
2. **建立新的代碼倉庫 (Repository)**：
   * 點擊頁面右上角的 **「New (新增)」** 按鈕。
   * **設定專案名稱**：例如輸入 `andy-hou-website` 或任何您喜歡的名稱。
   * **設定公開權限 (重要)**：請務必勾選 **`Public (公開)`**。若設定為 Private，免費版帳號將無法使用 Pages 服務。
   * 其他選項（如 Add a README, .gitignore）請保持預設，直接點擊底部的 **「Create repository (建立倉庫)」**。
3. **使用 Git 指令將本機專案推送至 GitHub (推薦方案)**：
   * 我們已為您在專案根目錄建立了 `.gitignore` 檔案，自動忽略 `node_modules` 等無須上傳的相依檔案。
   * 開啟您的終端機（Terminal）或 Command Prompt，將工作目錄切換至本機專案根目錄：
     ```bash
     cd "c:\Google Antigravity\Project01\personal-website-skill"
     ```
   * 依序執行以下 Git 指令來初始化、提交並推送程式碼：
     ```bash
     # 1. 初始化 Git 本地倉庫
     git init

     # 2. 將所有檔案加入暫存區（.gitignore 會自動排除 node_modules）
     git add .

     # 3. 提交變更並撰寫提交訊息
     git commit -m "Deploy initial personal website"

     # 4. 將預設分支命名為 main
     git branch -M main

     # 5. 連結到您在 GitHub 上建立的遠端倉庫（請將 <您的遠端倉庫URL> 替換為您在步驟 2 建立的倉庫網址，例如：https://github.com/您的帳號/您的倉庫名稱.git）
     git remote add origin <您的遠端倉庫URL>

     # 6. 將本地程式碼推送至 GitHub 遠端倉庫的 main 分支
     git push -u origin main
     ```
   * ⚠️ **防呆重點**：執行 Git 指令前，請確保您的 `index.html` 直接位於 `personal-website-skill` 目錄下（這已是目前結構），這樣推送上傳後，它會自動處於 GitHub 倉庫的最外層根目錄（Root）。

---

## ⚙️ 步驟二：啟用並設定 GitHub Pages (確保直接渲染網頁)

1. **進入 Pages 設定頁面**：
   * 在您的 GitHub 倉庫頁面頂端，點擊右側的 **「Settings (設定)」** (齒輪圖示)。
   * 在左側選單中，點擊 **「Pages」** 欄位。
2. **設定部署分支 (Build and deployment)**：
   * 在 **Source** 下拉選單中維持選取 **`Deploy from a branch`**。
   * 在 **Branch** 的第一個下拉選單中，將 `None` 改選為 **`main`** (或您的主分支名稱，通常為 `main`)。
   * 第二個資料夾選單維持選取 **`/(root)`**。
   * 點擊右側的 **「Save (儲存)」**。

---

## 🔗 步驟三：取得網址與手機分享

1. **等待網頁發布**：
   * 點擊儲存後，GitHub 就會自動在背景進行網頁的封裝與上線部署（約需 1-2 分鐘）。
   * 您可以重新整理頁面，當 Pages 設定頁面頂端出現一個綠色框框，並顯示：
     `Your site is live at https://<您的帳號名稱>.github.io/andy-hou-website/`
     即代表您的網站已成功上線！
2. **直接點擊觀看**：
   * 點選該網址，您的瀏覽器就會直接解析 HTML/CSS/JS 並渲染成精美的網頁，而不會顯示代碼！

---

## 📱 手機分享與觀看優化細節

* **社群分享卡片（Open Graph / Twitter Card）**：
  * 我們已在 HTML 檔的 `<head>` 區段中添加了專門的手機分享標籤。當您將您的 GitHub Pages 網址分享到 **LINE、LinkedIn、WeChat 或 Messenger** 時，系統會自動帶出您的個人頭像照片與資深工程師的專業職稱，呈現極具質感的社群預覽卡片。
* **RWD 響應式佈局**：
  * 本網站已具備完美的手機版排版。不論是透過何種手機瀏覽器（Chrome, Safari）開啟，都會自動排版為最舒適的手機閱讀模式。
