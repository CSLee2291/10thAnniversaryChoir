const Database = require('better-sqlite3');
const path = require('path');
const bcrypt = require('bcrypt');

const dbPath = path.join(__dirname, '../database.sqlite');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

function initDatabase() {
  console.log('🎵 Initializing database...');

  // Create tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS config (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      key TEXT UNIQUE NOT NULL,
      value TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS gallery_images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      url TEXT NOT NULL,
      alt_text TEXT,
      caption TEXT,
      grid_col_span INTEGER DEFAULT 1,
      grid_row_span INTEGER DEFAULT 1,
      display_order INTEGER DEFAULT 0,
      gradient_color TEXT DEFAULT 'black',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS feedbacks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      author TEXT NOT NULL,
      content TEXT NOT NULL,
      tag TEXT NOT NULL,
      is_highlight INTEGER DEFAULT 0,
      is_long INTEGER DEFAULT 0,
      is_ai_generated INTEGER DEFAULT 0,
      display_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed initial data
  seedInitialData();

  console.log('✅ Database initialized successfully');
}

function seedInitialData() {
  // Check if data already exists
  const configCount = db.prepare('SELECT COUNT(*) as count FROM config').get();
  if (configCount.count > 0) {
    console.log('📊 Database already seeded, skipping...');
    return;
  }

  console.log('🌱 Seeding initial data...');

  // Insert config data
  const insertConfig = db.prepare('INSERT INTO config (key, value) VALUES (?, ?)');
  const configData = [
    ['site_title', '弦誦拾光 - 10週年音樂會紀念'],
    ['concert_name', '東吳校友弦誦合唱團'],
    ['concert_date', '2025.12.21'],
    ['concert_location', '中山堂'],
    ['official_site', 'https://sites.google.com/alumni.scu.edu.tw/choir2'],
    ['hero_image_url', 'https://duk.tw/SGgdG1.jpg'],
    ['polish_image_url', 'https://duk.tw/SGgdG1.jpg'],
    ['conductor_letter_title', '來自指揮的一封家書'],
    ['conductor_letter_quote', '前天練唱後，我整個背肌如鐵板貼附僵硬... 還有一週就演出，看到許多團員沒唱熟，那些眼神都讓我錯愕！我深深覺得自己領導無方... 甚至一度想離開練唱現場，理智瀕臨極限。'],
    ['conductor_letter_content', '合唱團是團體共創音樂藝術... 若是熟悉度參差，就是 1+1 < 2。請大家一定要每天多次自我練習，讓我們在剩下的三次練唱共創音樂，留下生命珍貴記憶。'],
    ['conductor_name', '陳雲紅']
  ];

  const insertMany = db.transaction((items) => {
    for (const item of items) {
      insertConfig.run(item[0], item[1]);
    }
  });
  insertMany(configData);

  // Insert gallery images (from original HTML)
  const insertImage = db.prepare(`
    INSERT INTO gallery_images (url, alt_text, caption, grid_col_span, grid_row_span, display_order, gradient_color)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const images = [
    ['https://duk.tw/ZMh0Sq.jpg', 'Concert Highlight 1', '全團合唱的震撼', 2, 2, 1, 'black'],
    ['https://duk.tw/1KuH7i.jpg', 'Concert Highlight 2', '全團大合照', 1, 1, 2, 'black'],
    ['https://duk.tw/DkeWgr.jpg', 'Concert Highlight 3', '董事長風采', 1, 1, 3, 'black'],
    ['https://duk.tw/bkpkCD.jpg', 'Concert Highlight 4', '幕後人聲的對話', 1, 2, 4, 'black'],
    ['https://duk.tw/z9fWkh.jpg', 'Soprano Group', '溫柔婉約・女聲部', 1, 1, 5, 'rose'],
    ['https://duk.tw/hxPo4d.jpg', 'Male Group', '紳士風度・男聲部', 1, 1, 6, 'sky'],
    ['https://duk.tw/yJo8ip.jpg', 'Concert Highlight 5', '謝幕的榮耀', 3, 2, 7, 'black']
  ];

  const insertManyImages = db.transaction((items) => {
    for (const item of items) {
      insertImage.run(...item);
    }
  });
  insertManyImages(images);

  // Insert feedbacks (from original HTML)
  const insertFeedback = db.prepare(`
    INSERT INTO feedbacks (author, content, tag, is_highlight, is_long, display_order)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const feedbacks = [
    ['黃豐志 (專屬車伕)', '多年來身為車伕，在車窗外聽著歌聲... 雲紅老師的一封信，似乎預警著弦誦瀕臨懸崖... 然，隨著上台時刻到來，凝結的空氣頓時化為『美聲』和『美景』。讓人似乎不僅看到水面上優游的天鵝，也看到水面下奮力划水的雙蹼。幕後舞台下的偽醜小鴨，已翩然成為美麗優雅的天鵝鳳凰。', '深刻觀察', 1, 1, 1],
    ['東吳校友', '東吳校友團結生，吳儂軟語好時日。弦歌起舞共歡快，誦曲喜慶同心樂。經典曲目一首又一首，台上台下都在享受音樂，我想這是藝術走入生活中最好的例子了！感謝戴淑姝 阿姨招待！', '校友回饋', 1, 0, 2],
    ['Anita Su', '真的超好聽的！有一首歌印象深刻《如果明天就是下一生》，我聽到都流下眼淚。', '感動落淚', 0, 0, 3],
    ['美花朋友', '恭喜妳們！今天的演出真是精彩極了！已經打破合唱團的窠臼。東吳真是人才濟濟，除了高素質的合唱人才、傑出的指揮家，還有舞王、舞后，氣氛活潑生動，太棒了！', '精彩極了', 0, 0, 4],
    ['朋友分享 (FB)', '拿到節目單後，發現歌單的曲目大部份都是熟悉的... 第一首我不熟悉的歌出現，跟著歌詞感受，不知不覺已淚流滿面... 今天總共19首歌，每一首歌都有新意，唱作俱佳！', '深度聆聽', 0, 1, 5],
    ['合唱團好友', '你們唱得真好，和聲很美，尤其尾音的和諧收束在廳堂裡繚繞。尾音結束得好，是指揮平素對團員的要求與各聲部音準的掌握。歌詞全用背的，指揮在你們最後的跳舞段，動作如同鏡子一般，體貼又溫馨。', '專業點評', 0, 0, 6],
    ['團員致謝', '因為我們有雲紅老師在台上時而輕柔，時而激動著在空氣揮動的那雙巧手，就這麼緊緊牽勾住大家的心，終能可與老師一起呼吸！謝謝雲紅老師對弦誦的苦心的雕琢。', '師生情誼', 0, 0, 7],
    ['妹妹分享 (FB)', '沒想到歌聲意外地動人：旋律優美、洗滌心靈；歌詞雋永、餘韻悠長。在這個冬至日度過了一段美好的時光，也感受到樂齡族活力十足、熱情滿滿的一面。', '洗滌心靈', 0, 0, 8],
    ['音樂朋友', '音樂朋友大半時候整體聲線表現穩定，各聲部融合帶出音樂性... 結束後我第一個感嘆就是，整場完全背譜，真是個壯舉！雲紅老師指導的成果確實非凡。', '專業肯定', 0, 0, 9]
  ];

  const insertManyFeedbacks = db.transaction((items) => {
    for (const item of items) {
      insertFeedback.run(...item);
    }
  });
  insertManyFeedbacks(feedbacks);

  // Create default admin user (username: admin, password: admin123)
  const passwordHash = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)').run('admin', passwordHash);

  console.log('✅ Initial data seeded');
  console.log('⚠️  Default admin credentials: admin / admin123');
  console.log('⚠️  IMPORTANT: Change the password after first login!');
}

module.exports = { db, initDatabase };
