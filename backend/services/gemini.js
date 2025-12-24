/**
 * Gemini API Service
 * Handles all interactions with Google Gemini AI API
 */

require('dotenv').config();

class GeminiService {
  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY || '';
    this.baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models';
    this.model = 'gemini-2.5-flash';
  }

  /**
   * Generate audience feedback based on keywords
   * @param {string} keywords - User-provided keywords
   * @returns {Promise<string>} Generated feedback text
   */
  async generateFeedback(keywords) {
    if (!this.apiKey) {
      throw new Error('Gemini API Key 未設定。請至管理後台設定 API Key。');
    }

    const prompt = `你是參加『東吳校友弦誦合唱團 10週年音樂會』的觀眾。請根據以下關鍵字，寫一段約 50-80 字、感人肺腑、語氣溫暖的音樂會觀後感（繁體中文）：
關鍵字：${keywords}
風格：充滿感謝、讚嘆音樂性、詩意。`;

    try {
      const response = await fetch(
        `${this.baseUrl}/${this.model}:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          })
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'API 連線錯誤');
      }

      const data = await response.json();
      const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!generatedText) {
        throw new Error('無法生成內容，請重試');
      }

      return generatedText;
    } catch (error) {
      console.error('Gemini API Error:', error);
      throw error;
    }
  }

  /**
   * Test if an API key is valid
   * @param {string} apiKey - API key to test
   * @returns {Promise<object>} Test result
   */
  async testApiKey(apiKey) {
    const tempService = new GeminiService();
    tempService.apiKey = apiKey;

    try {
      await tempService.generateFeedback('測試');
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Update the API key
   * @param {string} newKey - New API key
   */
  updateApiKey(newKey) {
    this.apiKey = newKey;
    // Also update in database config table
    const { db } = require('../config/database');
    db.prepare('INSERT OR REPLACE INTO config (key, value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)')
      .run('gemini_api_key', newKey);
  }

  /**
   * Get API key status
   * @returns {object} Status with masked preview
   */
  getApiKeyStatus() {
    // Check database first for user-configured key
    const { db } = require('../config/database');
    const dbKey = db.prepare('SELECT value FROM config WHERE key = ?').get('gemini_api_key');

    const activeKey = dbKey?.value || this.apiKey;

    if (!activeKey) {
      return { configured: false };
    }

    // Return masked preview (show first 8 chars + ****)
    const preview = activeKey.substring(0, 8) + '****';
    return { configured: true, preview };
  }

  /**
   * Initialize with database key if available
   */
  initFromDatabase() {
    const { db } = require('../config/database');
    const dbKey = db.prepare('SELECT value FROM config WHERE key = ?').get('gemini_api_key');
    if (dbKey?.value) {
      this.apiKey = dbKey.value;
    }
  }
}

// Export singleton instance
const geminiService = new GeminiService();
geminiService.initFromDatabase();

module.exports = geminiService;
