const materialsData = [
    {
        category: '肥料',
        name: '尿素',
        element: '氮 (N)',
        diagnosis: '🚑 急救用：全株僵硬不長、葉片細小發黃',
        effect: '葉子瞬間變綠、飆速長大',
        partner: '➕ 水 (一定要完全溶解)',
        foliar: '3000倍',
        root: '2000倍',
        pot5: '10顆粒 (溶水澆灌)',
        warning: '極易肥傷！非急救勿用。',
        tags: ['急救', '長葉', '黃葉']
    },
    {
        category: '肥料',
        name: '豆粕',
        element: '氮 (N)',
        diagnosis: '平日保養：希望葉子長多一點、枝條變粗',
        effect: '長葉子、枝條變粗',
        partner: '➕ 廚餘菌 (加速分解/除臭)',
        foliar: null,
        root: null,
        pot5: '3~5g (半匙) 埋盆緣',
        warning: '需發酵，勿接觸根部，易發熱。',
        tags: ['長葉', '固肥']
    },
    {
        category: '肥料',
        name: '魚粉 / 虱目魚飼料',
        element: '氮/磷 (N/P)',
        diagnosis: '長勢停滯：葉片薄、顏色淡、無光澤',
        effect: '葉厚濃綠、生長衝刺',
        partner: '➕ 廚餘菌 (分解蛋白/除臭/防蛆)',
        foliar: null,
        root: null,
        pot5: '1~2g (1小匙) 淺埋或深埋',
        warning: '腥味重(防貓狗挖)，飼料易發霉需深埋。',
        tags: ['長葉', '腥味']
    },
    {
        category: '肥料',
        name: '骨粉',
        element: '磷/鈣 (P/Ca)',
        diagnosis: '換盆必用：根系抓不穩、都不開花',
        effect: '促進開花、根系強壯',
        partner: '➕ 培養土 (微生物助釋放)',
        foliar: null,
        root: null,
        pot5: '5g (1大匙) 鋪盆底',
        warning: '分解慢，最安全，不易肥傷。',
        tags: ['開花', '養根', '基肥']
    },
    {
        category: '肥料',
        name: '海鳥磷肥',
        element: '磷 (P)',
        diagnosis: '催花：有花苞但打不開、花苞掉落',
        effect: '強力催花、增加花苞',
        partner: '➕ 骨粉 (長效+速效雙管齊下)',
        foliar: null,
        root: null,
        pot5: '1g (少量) 撒土表',
        warning: '很鹹！小苗禁用，易燒根。',
        tags: ['開花', '速效']
    },
    {
        category: '肥料',
        name: '羊糞',
        element: '有機質 (N-P-K)',
        diagnosis: '改土：土變硬邦邦、澆水不透',
        effect: '改善土質、鬆土不傷根',
        partner: '➕ 椰纖土 (透氣性更佳)',
        foliar: null,
        root: null,
        pot5: '混土 10~20%',
        warning: '草莓首選。最溫和不傷根。',
        tags: ['改土', '草莓']
    },
    {
        category: '肥料',
        name: '雞糞',
        element: '高肥份 (N-P-K)',
        diagnosis: '(5吋盆不建議) 果樹/芋頭結球太小',
        effect: '果實變大、大補丸',
        partner: '➕ 堆肥 (混合發酵降低鹹度)',
        foliar: null,
        root: null,
        pot5: '禁用 (太鹹)',
        warning: '太鹹！建議8吋盆以上或地植用。',
        tags: ['果樹', '基肥']
    },
    {
        category: '肥料',
        name: '苦茶粕',
        element: '皂素',
        diagnosis: '殺蝸牛：葉子被吃出大洞、有黏液',
        effect: '殺蝸牛、蛞蝓、蚯蚓',
        partner: '單獨使用',
        foliar: null,
        root: null,
        pot5: '薄撒一層在土表',
        warning: '對魚有劇毒！避開魚池水源。',
        tags: ['殺蝸牛', '毒魚']
    },
    {
        category: '肥料',
        name: '苦楝粕',
        element: '印楝素',
        diagnosis: '驅土蟲：植物不明搖晃(根被吃)、雞母蟲',
        effect: '驅趕土棲害蟲',
        partner: '➕ 蟹殼粉 (雙重防禦：蟲+線蟲)',
        foliar: null,
        root: null,
        pot5: '5g 混入土中',
        warning: '天然驅蟲肥，預防為主。',
        tags: ['驅蟲', '基肥']
    },
    {
        category: '液肥/化工',
        name: '顧鈣好 (液態鈣)',
        element: '鈣 (Ca)',
        diagnosis: '🍓 草莓葉緣焦黑、果實軟爛、一碰就傷',
        effect: '防果實爛、細胞壁硬',
        partner: '➕ 硼 (奈斯) (鈣硼協力)',
        foliar: '800倍',
        root: '500倍',
        pot5: '每週一次',
        warning: '草莓必備。純鈣防爛果。',
        tags: ['補鈣', '草莓', '爛果']
    },
    {
        category: '液肥/化工',
        name: '奈斯鈣鎂硼',
        element: '硼/鎂 (B/Mg)',
        diagnosis: '花朵畸形醜醜(缺硼)、老葉黃(缺鎂)',
        effect: '保花保果、葉綠素生成',
        partner: '➕ 氨基酸 (吸收更快)',
        foliar: '1000倍',
        root: '1000倍',
        pot5: '2週一次 (綜合維他命)',
        warning: '玫瑰/草莓必備。倍數不可太濃。',
        tags: ['微量元素', '開花', '黃葉']
    },
    {
        category: '液肥/化工',
        name: '亞磷酸 + KOH',
        element: '磷/鉀 (P/K)',
        diagnosis: '🌧️ 連續下雨前預防露菌病、疫病',
        effect: '建立抗病體質 (植物疫苗)',
        partner: '➕ 展著劑 (黏在葉子上更久)',
        foliar: '1000倍',
        root: '1000倍',
        pot5: '7-10天一次 (需1:1混合)',
        warning: '需當天用完。單用會燒死植物。',
        tags: ['疫苗', '防病', '露菌']
    },
    {
        category: '液肥/化工',
        name: '硫酸亞鐵',
        element: '鐵/酸 (Fe/S)',
        diagnosis: '🔵 藍玫瑰變粉紅、新葉發黃(葉脈綠)',
        effect: '讓藍花更藍、救缺鐵黃葉',
        partner: '➕ 檸檬酸 (幫助鐵吸收)',
        foliar: '2000倍',
        root: '1000倍',
        pot5: '2週一次 (現泡現用)',
        warning: '藍玫瑰神器。氧化快(變紅水)則失效。',
        tags: ['調酸', '藍玫瑰', '黃葉']
    },
    {
        category: '液肥/化工',
        name: '硫酸鎂',
        element: '鎂 (Mg)',
        diagnosis: '老葉失去綠色、沒精神',
        effect: '幫助光合作用 (救老葉)',
        partner: '➕ 氮肥 (葉綠素生成)',
        foliar: '1000倍',
        root: '1000倍',
        pot5: '發黃時用',
        warning: '通用型。可與奈斯輪流用。',
        tags: ['黃葉', '光合作用']
    },
    {
        category: '液肥/化工',
        name: '矽酸鉀',
        element: '鉀/矽 (K/Si)',
        diagnosis: '夏天太熱、莖軟趴趴、預防白粉病',
        effect: '物理防禦 (防護罩)、葉硬',
        partner: '➕ 展著劑 (均勻覆蓋)',
        foliar: '1000倍',
        root: '1000倍',
        pot5: '每週一次',
        warning: '強鹼！藍玫瑰禁用。',
        tags: ['防熱', '白粉病']
    },
    {
        category: '液肥/化工',
        name: '糖蜜',
        element: '碳源',
        diagnosis: '養菌用 (製作液肥/堆肥)',
        effect: '菌種的食物',
        partner: '➕ 廚餘菌 (給菌吃的便當)',
        foliar: '300倍',
        root: '300倍',
        pot5: '擴培菌種用',
        warning: '螞蟻很愛，需密封。',
        tags: ['養菌']
    },
    {
        category: '藥劑',
        name: '次氯酸水',
        element: '氧化殺菌',
        diagnosis: '看到黑斑、發霉、灰黴、傷口爛掉',
        effect: '殺死細菌/真菌 (治療用)',
        partner: '單獨使用',
        foliar: '200ppm (5倍)',
        root: '200ppm',
        pot5: '傍晚噴灑 (無殘效)',
        warning: '怕光(見光死)，不可混肥。',
        tags: ['殺菌', '黑斑', '露菌']
    },
    {
        category: '藥劑',
        name: '百菌清',
        element: '廣效殺菌',
        diagnosis: '葉子出現不明斑點、炭疽病',
        effect: '廣效殺菌 (懶人專用)',
        partner: '➕ 展著劑 (增加藥效)',
        foliar: '300~500倍',
        root: '500倍',
        pot5: '5-7天一次',
        warning: '與次氯酸水擇一即可。',
        tags: ['殺菌']
    },
    {
        category: '藥劑',
        name: '賽素安',
        element: '系統性殺蟲',
        diagnosis: '嫩芽捲曲(薊馬)、密密麻麻小蟲(蚜蟲)',
        effect: '毒殺吸汁害蟲',
        partner: '單獨使用',
        foliar: '1000倍',
        root: '2000倍',
        pot5: '見蟲時用',
        warning: '對蜜蜂有毒！開花期避開。',
        tags: ['殺蟲', '蚜蟲', '薊馬']
    },
    {
        category: '藥劑',
        name: '窄域油 / 葵無露',
        element: '物理窒息',
        diagnosis: '葉背有紅紅小點/細網(紅蜘蛛)、白粉病',
        effect: '悶死紅蜘蛛',
        partner: '➕ 蘇力菌 (若同時有毛毛蟲)',
        foliar: '300~500倍',
        root: null,
        pot5: '傍晚噴灑',
        warning: '高溫禁用！中午噴會藥傷。',
        tags: ['紅蜘蛛', '有機', '白粉病']
    },
    {
        category: '藥劑',
        name: '矽藻土',
        element: '物理切割',
        diagnosis: '土表有螞蟻、小飛蟲、軟蟲',
        effect: '刺死軟蟲/螞蟻',
        partner: '保持乾燥',
        foliar: '直接噴粉',
        root: null,
        pot5: '撒土表',
        warning: '遇水失效。',
        tags: ['螞蟻', '物理', '小黑飛']
    },
    {
        category: '土壤/特殊',
        name: '蟹殼粉',
        element: '甲殼素',
        diagnosis: '根部長瘤(線蟲)、長勢莫名衰弱',
        effect: '防線蟲、誘發抗病',
        partner: '➕ 廚餘菌 (誘發放線菌吃線蟲)',
        foliar: null,
        root: null,
        pot5: '3g (1匙) 混土',
        warning: '亦可補鈣。需長期使用才有效。',
        tags: ['線蟲', '防病']
    },
    {
        category: '土壤/特殊',
        name: '草木灰',
        element: '鉀 (K)',
        diagnosis: '🍓 草莓不甜、口感水水的',
        effect: '增甜、抗病',
        partner: '➕ 堆肥 (混拌使用)',
        foliar: null,
        root: null,
        pot5: '1g (極少) 拌土',
        warning: '強鹼！藍玫瑰禁用。',
        tags: ['增甜', '禁忌']
    },
    {
        category: '土壤/特殊',
        name: '蚵殼粉',
        element: '鈣/鹼',
        diagnosis: '土表長青苔(太酸)、種十字花科蔬菜',
        effect: '土壤調鹼、中和酸性',
        partner: '單獨使用',
        foliar: null,
        root: null,
        pot5: '少量混土',
        warning: '強鹼！藍玫瑰禁用。',
        tags: ['調鹼', '禁忌']
    },
    {
        category: '土壤/特殊',
        name: '廚餘分解菌',
        element: '微生物',
        diagnosis: '廚餘不爛、魚粉發臭',
        effect: '加速腐熟、除臭',
        partner: '➕ 魚粉/豆粕 (超級好朋友)',
        foliar: '依說明',
        root: '依說明',
        pot5: '撒入混拌',
        warning: '怕殺菌劑(次氯酸)。',
        tags: ['除臭', '發酵']
    }
];

/*
 * ====================================================================
 *  常用兌水計算機 (g/ml)
 *  (優先使用葉面噴灑。數值已向上取整至 0.5g 或 1g 的「安全值」)
 *  (假設 1ml 肥料 ≈ 1g)
 * ====================================================================
 *
 * --- 尿素 ---
 *   - 葉面 (3000倍):
 *     - 500ml 水: 0.5g
 *     - 1000ml 水: 0.5g
 *     - 6L 水: 2g
 *
 * --- 顧鈣好 (液態鈣) ---
 *   - 葉面 (800倍):
 *     - 500ml 水: 1g
 *     - 1000ml 水: 1.5g
 *     - 6L 水: 7.5g
 *
 * --- 奈斯鈣鎂硼 ---
 *   - 葉面 (1000倍):
 *     - 500ml 水: 0.5g
 *     - 1000ml 水: 1g
 *     - 6L 水: 6g
 *
 * --- 亞磷酸 + KOH ---
 *   - 葉面 (1000倍):
 *     - 500ml 水: 0.5g
 *     - 1000ml 水: 1g
 *     - 6L 水: 6g
 *
 * --- 硫酸亞鐵 ---
 *   - 葉面 (2000倍):
 *     - 500ml 水: 0.5g
 *     - 1000ml 水: 0.5g
 *     - 6L 水: 3g
 *
 * --- 硫酸鎂 ---
 *   - 葉面 (1000倍):
 *     - 500ml 水: 0.5g
 *     - 1000ml 水: 1g
 *     - 6L 水: 6g
 *
 * --- 矽酸鉀 ---
 *   - 葉面 (1000倍):
 *     - 500ml 水: 0.5g
 *     - 1000ml 水: 1g
 *     - 6L 水: 6g
 *
 * --- 糖蜜 ---
 *   - 葉面 (300倍):
 *     - 500ml 水: 2g
 *     - 1000ml 水: 3.5g
 *     - 6L 水: 20g
 *
 * --- 次氯酸水 ---
 *   - 葉面 (200ppm ≈ 5000倍):
 *     - 500ml 水: 0.5g (約100mg)
 *     - 1000ml 水: 0.5g (約200mg)
 *     - 6L 水: 1.5g (約1200mg)
 *
 * --- 百菌清 ---
 *   - 葉面 (300-500倍):
 *     - 500ml 水: 1g - 2g
 *     - 1000ml 水: 2g - 3.5g
 *     - 6L 水: 12g - 20g
 *
 * --- 賽素安 ---
 *   - 葉面 (1000倍):
 *     - 500ml 水: 0.5g
 *     - 1000ml 水: 1g
 *     - 6L 水: 6g
 *
 * --- 窄域油 / 葵無露 ---
 *   - 葉面 (300-500倍):
 *     - 500ml 水: 1g - 2g
 *     - 1000ml 水: 2g - 3.5g
 *     - 6L 水: 12g - 20g
 *
 */