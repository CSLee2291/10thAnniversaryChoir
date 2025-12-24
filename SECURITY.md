# 安全政策 (Security Policy)

## 支援的版本

目前支援安全性更新的版本：

| 版本 | 支援狀態 |
| ---- | -------- |
| 1.0.x | :white_check_mark: |

## 回報安全漏洞

我們非常重視專案的安全性。如果您發現任何安全漏洞，請負責任地向我們回報。

### 如何回報

**請勿**在公開的 GitHub Issues 中回報安全漏洞。

請透過以下方式私下聯繫我們：

1. **Email**: [您的安全聯絡 Email]
2. 主旨請註明：`[SECURITY] 安全漏洞回報`

### 回報內容應包含

- 漏洞類型（例如：SQL Injection、XSS、CSRF 等）
- 受影響的檔案或功能
- 重現步驟
- 潛在影響
- 建議的修復方案（如有）

### 回應時程

- **確認回覆**: 24-48 小時內
- **初步評估**: 3-5 個工作日內
- **修復發布**: 視嚴重程度而定
  - 嚴重漏洞: 7 天內
  - 中等漏洞: 14 天內
  - 輕微漏洞: 30 天內

## 安全最佳實踐

### 部署前檢查清單

- [ ] 更改預設管理員密碼
- [ ] 設定強密碼的 `SESSION_SECRET`
- [ ] 啟用 HTTPS（正式環境）
- [ ] 定期更新依賴套件
- [ ] 定期備份資料庫
- [ ] 限制資料庫檔案權限
- [ ] 設定防火牆規則
- [ ] 啟用日誌記錄
- [ ] 定期檢查安全性日誌

### 環境變數安全

**絕對不要**將以下資訊提交到 Git：
- `.env` 檔案
- 資料庫檔案 (`.sqlite`, `.db`)
- API Keys
- 密碼或 Secrets

### 密碼要求

建議管理員密碼符合以下條件：
- 至少 12 個字元
- 包含大小寫字母
- 包含數字
- 包含特殊符號
- 不使用常見密碼

### API Key 管理

- ✅ API Key 儲存在伺服器端 (`.env` 或資料庫)
- ✅ 前端不直接存取 API Key
- ✅ 定期輪換 API Key
- ✅ 限制 API Key 權限範圍

### Session 安全

- ✅ 使用 HTTP-only cookies
- ✅ 啟用 secure flag (HTTPS)
- ✅ 設定適當的 session 過期時間
- ✅ 使用強隨機的 session secret

## 已知的安全考量

### 1. 預設管理員帳號

**風險**: 預設密碼 `admin123` 容易被猜測

**緩解措施**:
- 首次登入後立即要求更改密碼
- 文件中明確警告
- 考慮實作密碼複雜度檢查

### 2. 資料庫備份

**風險**: SQLite 檔案包含所有敏感資料

**緩解措施**:
- 定期備份到安全位置
- 限制檔案系統權限
- 考慮加密敏感欄位

### 3. Rate Limiting

**風險**: API 端點可能遭受暴力破解或 DDoS 攻擊

**緩解措施**:
- 實作 rate limiting
- 使用 express-rate-limit
- 監控異常流量

## 依賴套件安全

定期檢查依賴套件的安全漏洞：

```bash
# 檢查已知漏洞
npm audit

# 自動修復（非破壞性）
npm audit fix

# 更新套件
npm update
```

### 建議定期執行

```bash
# 每週執行
npm audit

# 每月執行
npm outdated
npm update
```

## 安全性更新訂閱

關注以下來源以接收安全性更新：

- [Node.js Security Releases](https://nodejs.org/en/blog/vulnerability/)
- [npm Security Advisories](https://www.npmjs.com/advisories)
- [GitHub Security Advisories](https://github.com/advisories)

## 致謝

感謝所有負責任地回報安全問題的研究人員和貢獻者。

---

最後更新: 2025-12-24
