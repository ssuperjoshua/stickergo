# StickerGo V0.13

更新方式：先從原版備份收藏，然後將 index.html、sw.js、manifest.webmanifest、icon-192.png、icon-512.png 覆蓋原 GitHub Pages 專案根目錄同名檔案。維持原網址、原 Supabase 專案及資料表，無需再次執行 SQL。打開原網站，等待「更新新版」並點選；確認標題 V0.13。
手機連線：備份／設定 → 私人雲端同步 → 測試連線 → 登入並同步。使用既有 StickerGo 私人同步帳號及公開金鑰，不是 Supabase 管理帳號密碼。
本機收藏資料庫及舊版登入儲存鍵沿用 V0.12。首次登入本機無收藏且偏好仍為預設時，自動讀取雲端，兩端有不同內容時先要求確認。
測試：JavaScript 語法檢查及模擬雲端雙向同步、錯誤、衝突、重新登入測試通過。實際 iPhone Safari、GitHub Pages 及 Supabase 連線待使用者驗證。
