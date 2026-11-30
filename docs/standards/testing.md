# 測試規範

> 狀態：目前只有手動檢查。自動化測試在 v1 上線後補上。

## 1. 每次改完都要做的手動檢查（現行）
- [ ] `2-start.bat` 啟動沒有紅字錯誤
- [ ] 瀏覽器 console 沒有 error
- [ ] 首頁：hover 每一列，文字變白、亂碼解碼、右側預覽圖出現並切換
- [ ] 用 Tab 鍵走一遍，focus 時也有一樣的效果
- [ ] 點進作品：綠色換頁、標題解碼、往下捲有視差
- [ ] 手機寬度（DevTools 375px）：沒有游標、沒有預覽圖、文字沒有被截斷
- [ ] 開啟「減少動態效果」後，動畫都停了
- [ ] `npm run build` 成功（SSG 會在 Node 跑每一頁，能抓到瀏覽器 API 誤用）

## 2. 自動化測試（規劃）
| 層級 | 工具 | 測什麼 |
|---|---|---|
| 單元測試 | Vitest（Angular 21 預設） | scramble directive 最後文字正確、`findProject` 找不到時回傳 undefined |
| 元件測試 | Angular Testing + Vitest | Home 的 `active` signal 與預覽圖 class 切換 |
| E2E | Playwright | 首頁 → hover → 點進作品 → 下一個作品，整條流程 |
| 無障礙 | axe（Playwright 內跑）+ Lighthouse | 對比、alt、focus 順序 |
| 後端單元 | xUnit | Service 層的規則 |
| 後端整合 | xUnit + Testcontainers（PostgreSQL） | API 打真的資料庫 |

## 3. 原則
- 測行為，不測實作細節（測「hover 後預覽圖出現」，不測「呼叫了哪個函式」）
- 修 bug 時先寫一個會失敗的測試，再修
- CI（GitHub Actions）跑不過就不能部署
