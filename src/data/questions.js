/* =========================================================================
 * Santa's Christmas Delivery – Easy Version 題庫檔
 * -------------------------------------------------------------------------
 * 總共 50 題，專為國小低年級設計，分成兩大題型：
 *   - picture  (圖片猜單字 / 黑色剪影) : 25 題 → 每場隨機抽 10 題
 *   - en_to_zh (英文翻中文)             : 25 題 → 每場隨機抽 10 題
 * 每場固定 20 題，兩大題型各 10 題，重新隨機排列且同一場不重複！
 * ========================================================================= */

window.SantaGame = window.SantaGame || {};

window.SantaGame.QUESTION_BANK = [
  /* ===================== A. Picture Questions (25 題) ===================== */
  {
    id: 'pic-01',
    type: 'picture',
    imageKey: 'santa',
    prompt: 'What is it?',
    promptZh: '猜猜看！這個黑色剪影是誰呢？',
    options: ['Santa Claus', 'snowman', 'reindeer', 'elf'],
    answer: 'Santa Claus',
    zh: '聖誕老人'
  },
  {
    id: 'pic-02',
    type: 'picture',
    imageKey: 'tree',
    prompt: 'What is it?',
    promptZh: '猜猜看！這個黑色剪影是什麼？',
    options: ['Christmas tree', 'bell', 'star', 'candy cane'],
    answer: 'Christmas tree',
    zh: '聖誕樹'
  },
  {
    id: 'pic-03',
    type: 'picture',
    imageKey: 'snowman',
    prompt: 'What is it?',
    promptZh: '猜猜看！冬天堆起來圓圓的是什麼？',
    options: ['snowman', 'teddy bear', 'angel', 'snowflake'],
    answer: 'snowman',
    zh: '雪人'
  },
  {
    id: 'pic-04',
    type: 'picture',
    imageKey: 'reindeer',
    prompt: 'What do you want?',
    promptZh: '你想要什麼呢？看看黑色剪影！',
    options: ['reindeer', 'sleigh', 'bell', 'mitten'],
    answer: 'reindeer',
    zh: '麋鹿'
  },
  {
    id: 'pic-05',
    type: 'picture',
    imageKey: 'sleigh',
    prompt: 'What is it?',
    promptZh: '聖誕老人坐著它飛在天空中喔！',
    options: ['sleigh', 'chimney', 'present', 'scarf'],
    answer: 'sleigh',
    zh: '雪橇'
  },
  {
    id: 'pic-06',
    type: 'picture',
    imageKey: 'stocking',
    prompt: 'What do you have?',
    promptZh: '你有什麼東西呢？看看剪影猜單字！',
    options: ['stocking', 'snowman', 'reindeer', 'candy cane'],
    answer: 'stocking',
    zh: '聖誕襪'
  },
  {
    id: 'pic-07',
    type: 'picture',
    imageKey: 'present',
    prompt: 'What do you want?',
    promptZh: '聖誕節你最想要什麼呢？',
    options: ['present', 'cookie', 'milk', 'candle'],
    answer: 'present',
    zh: '禮物'
  },
  {
    id: 'pic-08',
    type: 'picture',
    imageKey: 'bell',
    prompt: 'What do you have?',
    promptZh: '搖一搖會叮叮噹噹響喔！',
    options: ['bell', 'star', 'hat', 'stocking'],
    answer: 'bell',
    zh: '鈴鐺'
  },
  {
    id: 'pic-09',
    type: 'picture',
    imageKey: 'candycane',
    prompt: 'What do you want?',
    promptZh: '你想要哪一個甜甜的點心呢？',
    options: ['candy cane', 'milk', 'scarf', 'wreath'],
    answer: 'candy cane',
    zh: '拐杖糖'
  },
  {
    id: 'pic-10',
    type: 'picture',
    imageKey: 'wreath',
    prompt: 'What is it?',
    promptZh: '掛在門上圓圓的裝飾是什麼？',
    options: ['wreath', 'cookie', 'snowflake', 'star'],
    answer: 'wreath',
    zh: '聖誕花圈'
  },
  {
    id: 'pic-11',
    type: 'picture',
    imageKey: 'gingerbread',
    prompt: 'What do you want?',
    promptZh: '這個剪影是一個可愛的人形餅乾喔！',
    options: ['gingerbread man', 'snowman', 'elf', 'teddy bear'],
    answer: 'gingerbread man',
    zh: '薑餅人'
  },
  {
    id: 'pic-12',
    type: 'picture',
    imageKey: 'snowflake',
    prompt: 'What is it?',
    promptZh: '冬天從天空飄下來的白色晶體！',
    options: ['snowflake', 'star', 'bell', 'mitten'],
    answer: 'snowflake',
    zh: '雪花'
  },
  {
    id: 'pic-13',
    type: 'picture',
    imageKey: 'star',
    prompt: 'What do you have?',
    promptZh: '掛在聖誕樹頂端閃亮亮的！',
    options: ['star', 'snowflake', 'ornament', 'candle'],
    answer: 'star',
    zh: '星星'
  },
  {
    id: 'pic-14',
    type: 'picture',
    imageKey: 'chimney',
    prompt: 'What is it?',
    promptZh: '聖誕老人會從這裡送禮物進去喔！',
    options: ['chimney', 'sleigh', 'present', 'hat'],
    answer: 'chimney',
    zh: '煙囪'
  },
  {
    id: 'pic-15',
    type: 'picture',
    imageKey: 'elf',
    prompt: 'What is it?',
    promptZh: '他是聖誕老人可愛的小幫手！',
    options: ['elf', 'Santa Claus', 'angel', 'snowman'],
    answer: 'elf',
    zh: '小精靈'
  },
  {
    id: 'pic-16',
    type: 'picture',
    imageKey: 'mitten',
    prompt: 'What do you have?',
    promptZh: '冬天戴在手上暖呼呼的！',
    options: ['mitten', 'scarf', 'stocking', 'hat'],
    answer: 'mitten',
    zh: '手套'
  },
  {
    id: 'pic-17',
    type: 'picture',
    imageKey: 'candle',
    prompt: 'What do you have?',
    promptZh: '點亮之後會發光暖暖的喔！',
    options: ['candle', 'milk', 'bell', 'star'],
    answer: 'candle',
    zh: '蠟燭'
  },
  {
    id: 'pic-18',
    type: 'picture',
    imageKey: 'angel',
    prompt: 'What is it?',
    promptZh: '有翅膀和光環的剪影是誰呢？',
    options: ['angel', 'elf', 'snowman', 'teddy bear'],
    answer: 'angel',
    zh: '天使'
  },
  {
    id: 'pic-19',
    type: 'picture',
    imageKey: 'ornament',
    prompt: 'What do you have?',
    promptZh: '掛在聖誕樹上圓圓的球飾品！',
    options: ['ornament', 'wreath', 'cookie', 'bell'],
    answer: 'ornament',
    zh: '聖誕球'
  },
  {
    id: 'pic-20',
    type: 'picture',
    imageKey: 'fireplace',
    prompt: 'What is it?',
    promptZh: '屋子裡暖呼呼、有火苗的地方！',
    options: ['fireplace', 'chimney', 'sleigh', 'present'],
    answer: 'fireplace',
    zh: '壁爐'
  },
  {
    id: 'pic-21',
    type: 'picture',
    imageKey: 'hat',
    prompt: 'What do you have?',
    promptZh: '戴在頭上毛茸茸的聖誕節物品！',
    options: ['hat', 'scarf', 'mitten', 'stocking'],
    answer: 'hat',
    zh: '聖誕帽'
  },
  {
    id: 'pic-22',
    type: 'picture',
    imageKey: 'scarf',
    prompt: 'What do you have?',
    promptZh: '冬天圍在脖子上就不冷囉！',
    options: ['scarf', 'hat', 'mitten', 'candy cane'],
    answer: 'scarf',
    zh: '圍巾'
  },
  {
    id: 'pic-23',
    type: 'picture',
    imageKey: 'cookie',
    prompt: 'What do you want?',
    promptZh: '咬了一口甜甜脆脆的小點心！',
    options: ['cookie', 'milk', 'ornament', 'bell'],
    answer: 'cookie',
    zh: '餅乾'
  },
  {
    id: 'pic-24',
    type: 'picture',
    imageKey: 'milk',
    prompt: 'What do you want?',
    promptZh: '配餅乾一起喝的白色飲料！',
    options: ['milk', 'candle', 'cookie', 'star'],
    answer: 'milk',
    zh: '牛奶'
  },
  {
    id: 'pic-25',
    type: 'picture',
    imageKey: 'bear',
    prompt: 'What do you want?',
    promptZh: '小朋友最喜歡抱著的聖誕禮物玩偶！',
    options: ['teddy bear', 'snowman', 'reindeer', 'elf'],
    answer: 'teddy bear',
    zh: '泰迪熊'
  },

  /* ===================== B. English to Chinese (25 題) ===================== */
  {
    id: 'zh-01',
    type: 'en_to_zh',
    word: 'Santa Claus',
    prompt: 'What does "Santa Claus" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['聖誕老人', '雪人', '麋鹿', '禮物'],
    answer: '聖誕老人'
  },
  {
    id: 'zh-02',
    type: 'en_to_zh',
    word: 'Christmas tree',
    prompt: 'What does "Christmas tree" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['聖誕樹', '聖誕襪', '煙囪', '餅乾'],
    answer: '聖誕樹'
  },
  {
    id: 'zh-03',
    type: 'en_to_zh',
    word: 'snowman',
    prompt: 'What does "snowman" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['雪人', '聖誕老人', '天使', '小精靈'],
    answer: '雪人'
  },
  {
    id: 'zh-04',
    type: 'en_to_zh',
    word: 'reindeer',
    prompt: 'What does "reindeer" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['麋鹿', '泰迪熊', '雪橇', '鈴鐺'],
    answer: '麋鹿'
  },
  {
    id: 'zh-05',
    type: 'en_to_zh',
    word: 'sleigh',
    prompt: 'What does "sleigh" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['雪橇', '煙囪', '壁爐', '聖誕帽'],
    answer: '雪橇'
  },
  {
    id: 'zh-06',
    type: 'en_to_zh',
    word: 'stocking',
    prompt: 'What does "stocking" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['聖誕襪', '圍巾', '手套', '禮物'],
    answer: '聖誕襪'
  },
  {
    id: 'zh-07',
    type: 'en_to_zh',
    word: 'present',
    prompt: 'What does "present" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['禮物', '餅乾', '牛奶', '星星'],
    answer: '禮物'
  },
  {
    id: 'zh-08',
    type: 'en_to_zh',
    word: 'bell',
    prompt: 'What does "bell" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['鈴鐺', '花圈', '雪花', '蠟燭'],
    answer: '鈴鐺'
  },
  {
    id: 'zh-09',
    type: 'en_to_zh',
    word: 'candy cane',
    prompt: 'What does "candy cane" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['拐杖糖', '薑餅人', '牛奶', '聖誕球'],
    answer: '拐杖糖'
  },
  {
    id: 'zh-10',
    type: 'en_to_zh',
    word: 'wreath',
    prompt: 'What does "wreath" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['聖誕花圈', '聖誕樹', '星星', '圍巾'],
    answer: '聖誕花圈'
  },
  {
    id: 'zh-11',
    type: 'en_to_zh',
    word: 'gingerbread man',
    prompt: 'What does "gingerbread man" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['薑餅人', '雪人', '聖誕老人', '麋鹿'],
    answer: '薑餅人'
  },
  {
    id: 'zh-12',
    type: 'en_to_zh',
    word: 'snowflake',
    prompt: 'What does "snowflake" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['雪花', '冬天', '星星', '牛奶'],
    answer: '雪花'
  },
  {
    id: 'zh-13',
    type: 'en_to_zh',
    word: 'star',
    prompt: 'What does "star" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['星星', '鈴鐺', '蠟燭', '花圈'],
    answer: '星星'
  },
  {
    id: 'zh-14',
    type: 'en_to_zh',
    word: 'chimney',
    prompt: 'What does "chimney" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['煙囪', '雪橇', '聖誕襪', '手套'],
    answer: '煙囪'
  },
  {
    id: 'zh-15',
    type: 'en_to_zh',
    word: 'elf',
    prompt: 'What does "elf" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['小精靈', '天使', '麋鹿', '雪人'],
    answer: '小精靈'
  },
  {
    id: 'zh-16',
    type: 'en_to_zh',
    word: 'mitten',
    prompt: 'What does "mitten" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['手套', '圍巾', '聖誕帽', '聖誕襪'],
    answer: '手套'
  },
  {
    id: 'zh-17',
    type: 'en_to_zh',
    word: 'candle',
    prompt: 'What does "candle" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['蠟燭', '拐杖糖', '鈴鐺', '禮物'],
    answer: '蠟燭'
  },
  {
    id: 'zh-18',
    type: 'en_to_zh',
    word: 'angel',
    prompt: 'What does "angel" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['天使', '小精靈', '雪人', '泰迪熊'],
    answer: '天使'
  },
  {
    id: 'zh-19',
    type: 'en_to_zh',
    word: 'Merry Christmas',
    prompt: 'What does "Merry Christmas" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['聖誕快樂', '平安夜', '聖誕老人', '新年快樂'],
    answer: '聖誕快樂'
  },
  {
    id: 'zh-20',
    type: 'en_to_zh',
    word: 'Christmas Eve',
    prompt: 'What does "Christmas Eve" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['平安夜', '聖誕快樂', '冬天', '雪花'],
    answer: '平安夜'
  },
  {
    id: 'zh-21',
    type: 'en_to_zh',
    word: 'snow',
    prompt: 'What does "snow" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['雪', '星星', '壁爐', '煙囪'],
    answer: '雪'
  },
  {
    id: 'zh-22',
    type: 'en_to_zh',
    word: 'winter',
    prompt: 'What does "winter" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['冬天', '禮物', '鈴鐺', '餅乾'],
    answer: '冬天'
  },
  {
    id: 'zh-23',
    type: 'en_to_zh',
    word: 'cookie',
    prompt: 'What does "cookie" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['餅乾', '牛奶', '星星', '圍巾'],
    answer: '餅乾'
  },
  {
    id: 'zh-24',
    type: 'en_to_zh',
    word: 'milk',
    prompt: 'What does "milk" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['牛奶', '餅乾', '雪', '拐杖糖'],
    answer: '牛奶'
  },
  {
    id: 'zh-25',
    type: 'en_to_zh',
    word: 'scarf',
    prompt: 'What does "scarf" mean?',
    promptZh: '請選出正確的中文意思！',
    options: ['圍巾', '手套', '聖誕襪', '蠟燭'],
    answer: '圍巾'
  }
];
