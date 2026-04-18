const DECKS = {
  north_armor_push: {
    id: 'north_armor_push',
    name: '装甲推进',
    faction: 'north',
    factionName: '德国',
    difficulty: '简单',
    tags: ['中后期', '防守反击', '装甲压制'],
    description: '稳住前线，依靠装甲单位和重火力逐步压垮对手。'
  },
  red_blitz_rush: {
    id: 'red_blitz_rush',
    name: '闪击先遣',
    faction: 'red',
    factionName: '苏联',
    difficulty: '简单',
    tags: ['快攻', '爆发', '抢节奏'],
    description: '用低费部队和突击单位快速抢占节奏，在前期压制敌人。'
  },
  west_air_control: {
    id: 'west_air_control',
    name: '空袭控制',
    faction: 'west',
    factionName: '美国',
    difficulty: '中等',
    tags: ['控制', '远程打击', '战术协同'],
    description: '先侦察标记，再用远程火力和空袭精准清除关键目标。'
  }
};

const FACTION_BLUEPRINTS = [
  {
    id: 'germany',
    name: '德国',
    title: '协同装甲群',
    theme: '高组织度推进，靠协作与装甲撕开防线。',
    keyword: '协作',
    keywordText: '当一个带有协作的单位发起攻击时，若其所在战线或相邻战线中存在其他友军单位，则触发协作效果。',
    sample: { name: '第503重装甲营', cost: 6, stats: '5/7', type: '单位', text: '装甲 + 协作' }
  },
  {
    id: 'america',
    name: '美国',
    title: '联合战斗群',
    theme: '越成体系越强，依靠团结与支援滚起资源优势。',
    keyword: '团结',
    keywordText: '当玩家控制两个或以上友军单位时，带有团结的卡牌获得额外效果。',
    sample: { name: '第761坦克营', cost: 5, stats: '4/6', type: '单位', text: '装甲 + 团结' }
  },
  {
    id: 'japan',
    name: '日本',
    title: '决死突击群',
    theme: '高风险高收益，用玉碎和突击换取终结战机。',
    keyword: '玉碎',
    keywordText: '当一个带有玉碎的单位被消灭时，立即结算其玉碎效果。',
    sample: { name: '独立第1挺进营', cost: 4, stats: '4/3', type: '单位', text: '玉碎 + 突击' }
  },
  {
    id: 'china',
    name: '中国',
    title: '敌后游击网',
    theme: '灵活穿插、反复牵制，以游击和警戒拖垮对手。',
    keyword: '游击',
    keywordText: '当一个带有游击的单位完成攻击后，若其满足卡牌描述条件，则可以返回后排，或进入难以被直接锁定的状态直到下回合。',
    sample: { name: '独立第28守备营', cost: 5, stats: '3/6', type: '单位', text: '警戒 + 游击' }
  },
  {
    id: 'soviet',
    name: '苏联',
    title: '钢铁防线',
    theme: '硬顶战线，凭坚守和重装反压回去。',
    keyword: '坚守',
    keywordText: '当一个带有坚守的单位处于己方防线区域，或正在执行防御时，获得额外防御收益。',
    sample: { name: '近卫第12重坦克营', cost: 6, stats: '4/7', type: '单位', text: '装甲 + 坚守' }
  }
];

const COMMON_KEYWORDS = [
  { name: '突击', text: '带有突击的单位在登场回合即可发起攻击。' },
  { name: '警戒', text: '当敌方单位进入与该单位相邻的战线时，带有警戒的单位可以立即进行一次反击。' },
  { name: '装甲', text: '带有装甲的单位每回合第一次受到伤害时，该伤害减少1。' },
  { name: '支援', text: '当一个带有支援的单位处于后排时，可按照卡牌描述为前线友军提供加成。' }
];

const SITE_CARD_SEEDS = {
  '德国': [
    { name: '第12摩托化步兵营', type: '单位', rarity: '普通', keywords: ['协作'], cost: 2, stats: '2/2', effect: '攻击时，若同战线或相邻战线有友军，本次攻击力+1。' },
    { name: '第18侦察营', type: '单位', rarity: '普通', keywords: ['协作'], cost: 1, stats: '1/2', effect: '进场时查看敌方前线一个单位；若有友军相邻，本回合可先手攻击。' },
    { name: '第44工兵营', type: '单位', rarity: '普通', keywords: ['支援'], cost: 2, stats: '1/3', effect: '在后排时，使你的一张前线单位本回合防御+1。' },
    { name: '第39装甲掷弹兵营', type: '单位', rarity: '精锐', keywords: ['协作'], cost: 3, stats: '3/3', effect: '攻击时若触发协作，对目标再造成1点伤害。' },
    { name: '前线燃料补给', type: '支援', rarity: '精锐', keywords: ['支援'], cost: 2, stats: '-', effect: '本回合你下一张装甲单位费用-1，并获得突击。' },
    { name: '第15装甲营', type: '单位', rarity: '精锐', keywords: ['装甲'], cost: 4, stats: '3/5', effect: '每回合首次受到伤害时，伤害-1。' },
    { name: '装甲突进命令', type: '战术', rarity: '王牌', keywords: ['协作'], cost: 3, stats: '-', effect: '选择一个友军单位，若其相邻有友军，则立即发动一次攻击。' },
    { name: '重炮协同校射', type: '支援', rarity: '王牌', keywords: ['支援'], cost: 4, stats: '-', effect: '对一个敌军造成2点伤害；若你控制支援单位，则再造成1点伤害。' },
    { name: '第503重装甲营', type: '单位', rarity: '王牌', keywords: ['装甲', '协作'], cost: 6, stats: '5/7', effect: '装甲；协作触发时，本回合攻击力与生命值各+1。' },
    { name: '闪击突破', type: '战术', rarity: '传奇', keywords: ['协作', '突击'], cost: 5, stats: '-', effect: '使至多两个友军单位本回合获得突击；若它们相邻，则各再+1攻击。' }
  ],
  '美国': [
    { name: '第16步兵营', type: '单位', rarity: '普通', keywords: ['团结'], cost: 2, stats: '2/3', effect: '当你控制至少2个友军单位时，攻击力+1。' },
    { name: '第12补给营', type: '单位', rarity: '普通', keywords: ['支援'], cost: 2, stats: '1/3', effect: '进场时回复1点资源，或抽1张牌。' },
    { name: '第18机枪营', type: '单位', rarity: '普通', keywords: ['警戒'], cost: 2, stats: '2/3', effect: '敌方单位进入相邻战线时，对其造成1点反击伤害。' },
    { name: '第4战斗工兵营', type: '单位', rarity: '精锐', keywords: ['团结'], cost: 3, stats: '2/4', effect: '当团结触发时，获得+1防御直到回合结束。' },
    { name: '战地维修站', type: '支援', rarity: '精锐', keywords: ['支援'], cost: 2, stats: '-', effect: '选择一个友军装甲单位，恢复2点生命。' },
    { name: '第66装甲营', type: '单位', rarity: '精锐', keywords: ['装甲'], cost: 4, stats: '3/5', effect: '每回合首次受到伤害时，伤害-1。' },
    { name: '空地协同打击', type: '战术', rarity: '王牌', keywords: ['团结'], cost: 4, stats: '-', effect: '若你控制至少2个友军单位，对一个敌军造成3点伤害。' },
    { name: '航空侦察联络', type: '支援', rarity: '王牌', keywords: ['支援', '团结'], cost: 3, stats: '-', effect: '抽1张牌；若触发团结，再使一个友军本回合攻击+1。' },
    { name: '第761坦克营', type: '单位', rarity: '王牌', keywords: ['装甲', '团结'], cost: 5, stats: '4/6', effect: '装甲；团结触发时可额外推进一格或攻击+1。' },
    { name: '全面补给', type: '战术', rarity: '传奇', keywords: ['团结', '支援'], cost: 5, stats: '-', effect: '抽2张牌并回复1点资源；若控制至少2个友军，再使一个单位恢复全部生命。' }
  ],
  '日本': [
    { name: '第11步兵营', type: '单位', rarity: '普通', keywords: ['玉碎'], cost: 2, stats: '2/2', effect: '被消灭时，对攻击它的单位造成1点伤害。' },
    { name: '第6山炮营', type: '单位', rarity: '普通', keywords: ['支援'], cost: 2, stats: '1/2', effect: '在后排时，使一个友军单位攻击+1。' },
    { name: '第14工兵营', type: '单位', rarity: '普通', keywords: ['支援'], cost: 2, stats: '1/3', effect: '进场时使一个友军单位获得+1防御。' },
    { name: '第3战车营', type: '单位', rarity: '精锐', keywords: ['装甲'], cost: 4, stats: '3/4', effect: '每回合首次受到伤害时，伤害-1。' },
    { name: '前沿补给据点', type: '支援', rarity: '精锐', keywords: ['支援'], cost: 2, stats: '-', effect: '使一个友军单位本回合费用降低1，或恢复1点生命。' },
    { name: '第1挺进营', type: '单位', rarity: '精锐', keywords: ['突击'], cost: 3, stats: '3/2', effect: '登场回合即可攻击。' },
    { name: '白刃突击', type: '战术', rarity: '王牌', keywords: ['突击'], cost: 3, stats: '-', effect: '使一个步兵单位本回合攻击+2并获得突击。' },
    { name: '战地军旗', type: '支援', rarity: '王牌', keywords: ['玉碎'], cost: 3, stats: '-', effect: '本回合你的友军单位被消灭时，对敌方总部造成1点伤害。' },
    { name: '独立第1挺进营', type: '单位', rarity: '王牌', keywords: ['玉碎', '突击'], cost: 4, stats: '4/3', effect: '突击；被消灭时，对敌方前线一个单位造成2点伤害。' },
    { name: '玉碎命令', type: '战术', rarity: '传奇', keywords: ['玉碎'], cost: 5, stats: '-', effect: '本回合你的所有友军获得“被消灭时，对敌方总部造成1点伤害”。' }
  ],
  '中国': [
    { name: '第7步兵营', type: '单位', rarity: '普通', keywords: ['游击'], cost: 2, stats: '2/2', effect: '攻击后，若未被反击，可返回后排。' },
    { name: '第3守备营', type: '单位', rarity: '普通', keywords: ['警戒'], cost: 2, stats: '1/4', effect: '敌方进入相邻战线时，立即对其造成1点伤害。' },
    { name: '第11游击营', type: '单位', rarity: '普通', keywords: ['游击'], cost: 2, stats: '1/2', effect: '攻击敌方后，可改为撤回后排并抽1张牌。' },
    { name: '第5山地营', type: '单位', rarity: '精锐', keywords: ['警戒'], cost: 3, stats: '2/4', effect: '在山地/防线位置时攻击与防御各+1。' },
    { name: '后方运输线', type: '支援', rarity: '精锐', keywords: ['支援'], cost: 2, stats: '-', effect: '为一个友军恢复1点生命，并使其下回合费用-1。' },
    { name: '独立第2突击营', type: '单位', rarity: '精锐', keywords: ['游击'], cost: 3, stats: '3/2', effect: '攻击后可移动到相邻空战线；若移动成功，本回合不受反击。' },
    { name: '阵地警戒', type: '战术', rarity: '王牌', keywords: ['警戒'], cost: 3, stats: '-', effect: '本回合你的所有守备类单位获得警戒，且首次反击伤害+1。' },
    { name: '民兵协同', type: '支援', rarity: '王牌', keywords: ['支援', '游击'], cost: 3, stats: '-', effect: '召唤一个1/1民兵单位；若你控制带游击的单位，再召唤一个。' },
    { name: '独立第28守备营', type: '单位', rarity: '王牌', keywords: ['警戒', '游击'], cost: 5, stats: '3/6', effect: '警戒；若本回合受到攻击后存活，下回合攻击+2。' },
    { name: '绝地反击', type: '战术', rarity: '传奇', keywords: ['游击'], cost: 4, stats: '-', effect: '选择一个带游击的单位立即攻击；攻击后返回后排并再次造成1点伤害。' }
  ],
  '苏联': [
    { name: '第14步兵营', type: '单位', rarity: '普通', keywords: ['坚守'], cost: 2, stats: '1/4', effect: '在己方防线时，所受伤害-1。' },
    { name: '第6工兵营', type: '单位', rarity: '普通', keywords: ['支援'], cost: 2, stats: '1/3', effect: '在后排时，使一个前线友军防御+1。' },
    { name: '第7自行火炮营', type: '单位', rarity: '普通', keywords: ['支援'], cost: 3, stats: '2/3', effect: '在后排时，回合开始对敌方前线随机单位造成1点伤害。' },
    { name: '独立第5坦克营', type: '单位', rarity: '精锐', keywords: ['装甲'], cost: 4, stats: '3/5', effect: '每回合首次受到伤害时，伤害-1。' },
    { name: '后备兵员补充', type: '支援', rarity: '精锐', keywords: ['支援'], cost: 2, stats: '-', effect: '恢复一个友军2点生命；若其带坚守，再额外+1防御。' },
    { name: '近卫第2步兵营', type: '单位', rarity: '精锐', keywords: ['坚守'], cost: 3, stats: '2/5', effect: '在防御后若仍存活，获得+1攻击。' },
    { name: '冬季反攻', type: '战术', rarity: '王牌', keywords: ['坚守'], cost: 4, stats: '-', effect: '若你本回合承受过攻击，使一个友军单位立即反击并获得+2攻击。' },
    { name: '政委督战', type: '支援', rarity: '王牌', keywords: ['坚守', '支援'], cost: 3, stats: '-', effect: '在后排时，你的带坚守单位攻击与防御各+1。' },
    { name: '近卫第12重坦克营', type: '单位', rarity: '王牌', keywords: ['装甲', '坚守'], cost: 6, stats: '4/7', effect: '装甲；处于己方防线时攻击+1，且无法被首次攻击击退。' },
    { name: '全线动员', type: '战术', rarity: '传奇', keywords: ['坚守'], cost: 5, stats: '-', effect: '本回合你的所有友军获得+1防御；己方防线中的单位再获得+1攻击。' }
  ]
};

const SITE_CARD_LIBRARY = buildSiteCardLibrary();


function buildSiteCardLibrary() {
  const variants = ['先遣', '主力', '加强', '预备'];
  const costShift = [0, 0, 1, -1];
  const statShift = ['', ' +协同', ' +压制', ' +机动'];
  const result = [];

  Object.entries(SITE_CARD_SEEDS).forEach(([faction, seeds]) => {
    variants.forEach((variant, variantIndex) => {
      seeds.forEach((seed, seedIndex) => {
        const isUnit = seed.type === '单位';
        const nextCost = Math.max(1, seed.cost + costShift[variantIndex]);
        result.push({
          faction,
          name: variantIndex === 0 ? seed.name : `${variant}${seed.name}`,
          type: seed.type,
          rarity: seed.rarity,
          keywords: [...seed.keywords],
          cost: nextCost,
          stats: isUnit ? seed.stats : '-',
          effect: variantIndex === 0 ? seed.effect : `${seed.effect}${statShift[variantIndex]}`,
          group: seedIndex,
          batch: '第一批',
          badge: '⛑'
        });
      });
    });
  });

  return result;
}

const CARD_LIBRARY = {
  north_001: card('north_001', '第311装甲掷弹兵团', 'north', 'unit', 3, '协作', { attack: 2, health: 3, keywords: ['coordination'], tags: ['infantry'] }),
  north_002: card('north_002', '第9防御营', 'north', 'unit', 3, '守卫', { attack: 1, health: 4, keywords: ['guard'], tags: ['infantry'] }),
  north_003: card('north_003', 'sdkfz 234装甲侦察车', 'north', 'unit', 3, '突击', { attack: 3, health: 2, keywords: ['charge'], tags: ['vehicle'] }),
  north_004: card('north_004', '第3战地医护连', 'north', 'unit', 3, '回合结束时，为一个受伤友军回复1点生命。', { attack: 1, health: 3, tags: ['medic', 'infantry'] }),
  north_005: card('north_005', 'leFH 18榴弹炮组', 'north', 'unit', 4, '远程', { attack: 3, health: 3, keywords: ['ranged'], tags: ['artillery'] }),
  north_006: card('north_006', '四号H型坦克', 'north', 'unit', 5, '装甲1', { attack: 4, health: 5, keywords: ['armor1'], tags: ['tank', 'vehicle'] }),
  north_101: card('north_101', '炮火覆盖', 'north', 'command', 2, '对一个敌方单位造成2点伤害。', { targetType: 'enemy-unit' }),
  north_102: card('north_102', '战地抢修', 'north', 'command', 2, '一个友军回复2点生命；若是载具，则回复3点。', { targetType: 'friendly-unit' }),
  north_103: card('north_103', '定点清除', 'north', 'command', 4, '消灭一个生命值不高于4的敌方单位。', { targetType: 'enemy-unit' }),
  north_201: card('north_201', '前线补给站', 'north', 'support', 3, '回合开始时，若前线至少有2个单位，则获得1点额外能量。'),

  red_001: card('red_001', '第11突击连', 'red', 'unit', 1, '进场时，本回合不能攻击基地。', { attack: 1, health: 1, tags: ['infantry'] }),
  red_002: card('red_002', '第5摩托化步兵排', 'red', 'unit', 2, '若你本回合已先进行过一次攻击，则获得+1攻击。', { attack: 2, health: 2, tags: ['infantry'] }),
  red_003: card('red_003', 'T-60轻型坦克', 'red', 'unit', 2, '突击', { attack: 2, health: 1, keywords: ['charge'], tags: ['tank', 'vehicle'] }),
  red_004: card('red_004', '第22火焰喷射工兵班', 'red', 'unit', 3, '攻击守卫单位时，本次战斗中+1攻击。', { attack: 3, health: 2, tags: ['engineer', 'infantry'] }),
  red_005: card('red_005', '第7突击炮营', 'red', 'unit', 3, '无效果', { attack: 3, health: 3, tags: ['artillery', 'vehicle'] }),
  red_006: card('red_006', '第3近卫冲锋队', 'red', 'unit', 4, '若你本回合打出过指令牌，则获得突击。', { attack: 4, health: 2, tags: ['infantry'] }),
  red_101: card('red_101', '闪击推进', 'red', 'command', 1, '一个友军本回合+1攻击；若其在前线，再额外+1。', { targetType: 'friendly-unit' }),
  red_102: card('red_102', '燃烧弹齐射', 'red', 'command', 2, '对一个单位造成2点伤害；若目标有守卫，则改为3点。', { targetType: 'enemy-unit' }),
  red_103: card('red_103', '全速冲锋', 'red', 'command', 3, '最多2个友方前线单位本回合+1攻击。', { targetType: 'friendly-frontline' }),
  red_201: card('red_201', '前进集结地', 'red', 'support', 2, '你每回合打出的第一个2费单位费用-1。'),

  west_001: card('west_001', '第8侦察分队', 'west', 'unit', 2, '进场时，标记一个敌军单位。', { attack: 1, health: 2, tags: ['infantry'] }),
  west_002: card('west_002', '前线观测组', 'west', 'unit', 2, '你的指令对被标记单位造成的伤害+1。', { attack: 1, health: 3, tags: ['infantry'] }),
  west_003: card('west_003', 'P-40战斗机', 'west', 'unit', 4, '远程；可以攻击后方单位。', { attack: 3, health: 2, keywords: ['ranged'], tags: ['aircraft', 'vehicle'] }),
  west_004: card('west_004', '俯冲轰炸机中队', 'west', 'unit', 5, '进场时，对一个被标记单位造成2点伤害。', { attack: 4, health: 3, tags: ['aircraft', 'vehicle'] }),
  west_005: card('west_005', 'B-25轰炸机编队', 'west', 'unit', 7, '进场时，对所有被标记敌军各造成2点伤害。', { attack: 5, health: 5, tags: ['aircraft', 'vehicle'] }),
  west_006: card('west_006', '野战炮兵第6连', 'west', 'unit', 4, '远程', { attack: 3, health: 3, keywords: ['ranged'], tags: ['artillery'] }),
  west_101: card('west_101', '低空侦察', 'west', 'command', 1, '标记一个敌方单位，然后抽1张牌。', { targetType: 'enemy-unit' }),
  west_102: card('west_102', '定点轰炸', 'west', 'command', 2, '对一个敌方单位造成2点伤害；若目标被标记，则改为4点。', { targetType: 'enemy-unit' }),
  west_103: card('west_103', '联合作战', 'west', 'command', 4, '标记至多两个敌方单位，然后抽1张牌。', { targetType: 'enemy-units' }),
  west_201: card('west_201', '空地协调站', 'west', 'support', 3, '你每回合第一次标记敌军单位时，抽1张牌。')
};

const DECK_ENTRIES = {
  north_armor_push: [
    ['north_001', 3], ['north_002', 2], ['north_003', 2], ['north_004', 2], ['north_005', 2], ['north_006', 2],
    ['north_101', 3], ['north_102', 2], ['north_103', 1], ['north_201', 1]
  ],
  red_blitz_rush: [
    ['red_001', 3], ['red_002', 3], ['red_003', 2], ['red_004', 2], ['red_005', 2], ['red_006', 2],
    ['red_101', 2], ['red_102', 2], ['red_103', 1], ['red_201', 1]
  ],
  west_air_control: [
    ['west_001', 3], ['west_002', 2], ['west_003', 2], ['west_004', 2], ['west_005', 1], ['west_006', 2],
    ['west_101', 3], ['west_102', 3], ['west_103', 1], ['west_201', 1]
  ]
};

const app = document.getElementById('app');
const modalRoot = document.getElementById('modal-root');

const ui = {
  screen: 'home',
  p1DeckId: null,
  p2DeckId: null,
  gameMode: 'pvp',
  selectedCardId: null,
  selectedUnitId: null,
  actionMode: null,
  message: '轮到你行动',
  turnSwitchVisible: false
};

const state = {
  game: null,
  nextUnitId: 1,
  aiEnabled: false,
  aiPlayerId: 'p2',
  aiTimer: null
};

const DEFAULT_SHARE_SETUP = {
  mode: 'pve',
  p1DeckId: 'north_armor_push',
  p2DeckId: 'red_blitz_rush'
};

const QUICK_MATCHES = [
  {
    id: 'starter',
    label: '新手开局',
    description: '德国装甲推进 vs 苏联闪击先遣，最适合第一次上手。',
    mode: 'pve',
    p1DeckId: 'north_armor_push',
    p2DeckId: 'red_blitz_rush'
  },
  {
    id: 'airstrike',
    label: '空袭压制局',
    description: '美国空袭控制 vs 苏联闪击先遣，更偏控制和解牌。',
    mode: 'pve',
    p1DeckId: 'west_air_control',
    p2DeckId: 'red_blitz_rush'
  },
  {
    id: 'mirror',
    label: '双人线下对打',
    description: '两个人轮流操作一台设备，适合同桌试玩。',
    mode: 'pvp',
    p1DeckId: 'north_armor_push',
    p2DeckId: 'west_air_control'
  }
];

applyUrlState();
render();

function card(id, name, faction, type, cost, effectText, extras = {}) {
  return { id, name, faction, type, cost, effectText, attack: null, health: null, keywords: [], tags: [], targetType: 'none', ...extras };
}

function isValidDeckId(deckId) {
  return Boolean(deckId && DECKS[deckId]);
}

function applyUrlState() {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search);
  const screen = params.get('screen');
  const mode = params.get('mode');
  const p1DeckId = params.get('p1');
  const p2DeckId = params.get('p2');
  const autostart = params.get('autostart') === '1';

  if (screen && ['home', 'decks', 'intel', 'battle'].includes(screen)) ui.screen = screen;
  if (mode && ['pvp', 'pve'].includes(mode)) ui.gameMode = mode;
  if (isValidDeckId(p1DeckId)) ui.p1DeckId = p1DeckId;
  if (isValidDeckId(p2DeckId)) ui.p2DeckId = p2DeckId;

  if (autostart) {
    ui.gameMode = mode === 'pvp' ? 'pvp' : DEFAULT_SHARE_SETUP.mode;
    ui.p1DeckId = isValidDeckId(p1DeckId) ? p1DeckId : DEFAULT_SHARE_SETUP.p1DeckId;
    ui.p2DeckId = isValidDeckId(p2DeckId) ? p2DeckId : DEFAULT_SHARE_SETUP.p2DeckId;
    state.game = createGame(ui.p1DeckId, ui.p2DeckId);
    ui.screen = 'battle';
  }
}

function buildShareUrl(options = {}) {
  if (typeof window === 'undefined') return '';

  const params = new URLSearchParams();
  const mode = options.mode || ui.gameMode || DEFAULT_SHARE_SETUP.mode;
  const p1DeckId = options.p1DeckId || ui.p1DeckId || DEFAULT_SHARE_SETUP.p1DeckId;
  const p2DeckId = options.p2DeckId || ui.p2DeckId || DEFAULT_SHARE_SETUP.p2DeckId;
  const screen = options.screen || (options.autostart ? 'battle' : ui.screen);

  params.set('screen', screen);
  params.set('mode', mode);
  if (isValidDeckId(p1DeckId)) params.set('p1', p1DeckId);
  if (isValidDeckId(p2DeckId)) params.set('p2', p2DeckId);
  if (options.autostart) params.set('autostart', '1');

  return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
}

function syncUrlState() {
  if (typeof window === 'undefined' || !window.history?.replaceState) return;
  const autostart = ui.screen === 'battle';
  const nextUrl = buildShareUrl({ autostart, screen: ui.screen });
  window.history.replaceState({}, '', nextUrl);
}

function copyQuickStartLink(config = {}) {
  const shareUrl = buildShareUrl({
    mode: config.mode || ui.gameMode || DEFAULT_SHARE_SETUP.mode,
    p1DeckId: config.p1DeckId || ui.p1DeckId || DEFAULT_SHARE_SETUP.p1DeckId,
    p2DeckId: config.p2DeckId || ui.p2DeckId || DEFAULT_SHARE_SETUP.p2DeckId,
    screen: 'battle',
    autostart: true
  });

  const onSuccess = () => {
    ui.message = '试玩链接已复制，发给同学即可直接进入 AI 对战。';
    render();
  };

  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(shareUrl).then(onSuccess).catch(() => {
      window.prompt('复制这个试玩链接', shareUrl);
    });
    return;
  }

  window.prompt('复制这个试玩链接', shareUrl);
}

function getDeckById(deckId) {
  return DECKS[deckId];
}

function getCardById(cardId) {
  return CARD_LIBRARY[cardId];
}

function expandDeck(deckId) {
  const entries = DECK_ENTRIES[deckId];
  const result = [];
  for (const [cardId, count] of entries) {
    for (let i = 0; i < count; i += 1) result.push(cardId);
  }
  return result;
}

function createPlayer(id, deckId, name, hasBonusEnergy) {
  return {
    id,
    name,
    deckId,
    deck: getDeckById(deckId),
    baseHealth: 20,
    maxEnergy: 0,
    currentEnergy: 0,
    drawPile: shuffle(expandDeck(deckId)),
    hand: [],
    discardPile: [],
    frontline: [null, null, null],
    backline: [null, null, null],
    supports: [],
    hasBonusEnergy,
    usedBonusEnergy: false,
    bonusEnergyThisTurn: 0,
    commandPlayedThisTurn: false,
    hasAttackedThisTurn: false,
    markDrawUsed: false,
    factionPowerUsed: false,
    commandDiscount: 0
  };
}

function createGame(p1DeckId, p2DeckId) {
  state.nextUnitId = 1;
  state.aiEnabled = ui.gameMode === 'pve';
  state.aiPlayerId = 'p2';
  if (state.aiTimer) {
    clearTimeout(state.aiTimer);
    state.aiTimer = null;
  }

  const game = {
    turn: 1,
    phase: 'main',
    activePlayerId: 'p1',
    winnerId: null,
    winnerReason: null,
    logs: [],
    players: {
      p1: createPlayer('p1', p1DeckId, '玩家1', false),
      p2: createPlayer('p2', p2DeckId, state.aiEnabled ? 'AI 指挥官' : '玩家2', true)
    }
  };

  drawCards(game, 'p1', 4);
  drawCards(game, 'p2', 4);
  drawCards(game, 'p2', 1);

  game.players.p1.maxEnergy = 1;
  game.players.p1.currentEnergy = 1;

  addLog(game, `对局开始：${game.players.p1.deck.name} 对阵 ${game.players.p2.deck.name}`);
  addLog(game, '玩家1先手');
  return game;
}

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function drawCards(game, playerId, count) {
  const player = game.players[playerId];
  for (let i = 0; i < count; i += 1) {
    if (!player.drawPile.length) {
      finishGame(game, getOpponentId(playerId), '牌库耗尽');
      return;
    }
    player.hand.push(player.drawPile.shift());
  }
}

function addLog(game, text, type = 'system') {
  game.logs.push({ id: `${Date.now()}-${Math.random()}`, text, type });
}

function finishGame(game, winnerId, reason) {
  if (game.winnerId) return;
  game.winnerId = winnerId;
  game.winnerReason = reason;
  addLog(game, `${game.players[winnerId].name} 获胜：${reason}`);
}

function getActivePlayer(game) {
  return game.players[game.activePlayerId];
}

function getOpponentId(playerId) {
  return playerId === 'p1' ? 'p2' : 'p1';
}

function getOpponentPlayer(game) {
  return game.players[getOpponentId(game.activePlayerId)];
}

function isAiTurn() {
  return Boolean(state.aiEnabled && state.game && !state.game.winnerId && state.game.activePlayerId === state.aiPlayerId);
}

function scheduleAiTurn(delay = 700) {
  if (!isAiTurn()) return;
  if (state.aiTimer) clearTimeout(state.aiTimer);
  state.aiTimer = setTimeout(() => {
    state.aiTimer = null;
    runAiTurn();
  }, delay);
}

function findUnit(game, instanceId) {
  for (const player of Object.values(game.players)) {
    for (const laneName of ['frontline', 'backline']) {
      for (let i = 0; i < player[laneName].length; i += 1) {
        const unit = player[laneName][i];
        if (unit && unit.instanceId === instanceId) {
          return { unit, player, laneName, index: i };
        }
      }
    }
  }
  return null;
}

function countUnits(player, laneName) {
  return player[laneName].filter(Boolean).length;
}

function hasKeyword(unit, keyword) {
  return unit.keywords.includes(keyword);
}

function hasTag(unit, tag) {
  return unit.tags.includes(tag);
}

function isArmorUnit(unit) {
  return hasTag(unit, 'tank') || hasTag(unit, 'vehicle');
}

function createUnitInstance(card, ownerId, lane, slotIndex, game) {
  return {
    instanceId: `u${game.turn}-${state.nextUnitId++}`,
    cardId: card.id,
    ownerId,
    name: card.name,
    lane,
    slotIndex,
    baseAttack: card.attack,
    baseHealth: card.health,
    currentHealth: card.health,
    keywords: [...(card.keywords || [])],
    tags: [...(card.tags || [])],
    canAttack: card.keywords.includes('charge'),
    hasAttacked: false,
    justPlayed: true,
    tempAttackBonus: 0,
    tempDamageReduction: 0,
    marked: false
  };
}

function getUnitAttack(unit, game) {
  let value = unit.baseAttack + (unit.tempAttackBonus || 0);
  const owner = game.players[unit.ownerId];
  if (unit.cardId === 'red_002' && owner.hasAttackedThisTurn) value += 1;
  return value;
}

function applyDamage(unit, amount) {
  let damage = amount;
  if (hasKeyword(unit, 'armor1')) damage = Math.max(0, damage - 1);
  if (unit.tempDamageReduction) damage = Math.max(0, damage - unit.tempDamageReduction);
  unit.currentHealth -= damage;
  return damage;
}

function healUnit(game, instanceId, amount) {
  const found = findUnit(game, instanceId);
  if (!found) return;
  found.unit.currentHealth = Math.min(found.unit.baseHealth, found.unit.currentHealth + amount);
  addLog(game, `${found.unit.name} 回复了 ${amount} 点生命`, 'heal');
}

function dealDamageToUnit(game, instanceId, amount) {
  const found = findUnit(game, instanceId);
  if (!found) return;
  const owner = game.players[found.unit.ownerId];
  const bonus = owner.id === 'p1' || owner.id === 'p2' ? 0 : 0;
  const actual = applyDamage(found.unit, amount + bonus);
  addLog(game, `${found.unit.name} 受到 ${actual} 点伤害`, 'damage');
}

function cleanupDeadUnits(game) {
  for (const player of Object.values(game.players)) {
    for (const laneName of ['frontline', 'backline']) {
      for (let i = 0; i < player[laneName].length; i += 1) {
        const unit = player[laneName][i];
        if (unit && unit.currentHealth <= 0) {
          player.discardPile.push(unit.cardId);
          addLog(game, `${unit.name} 被消灭`, 'destroy');
          player[laneName][i] = null;
        }
      }
    }
  }
}

function runAiTurn() {
  const game = state.game;
  if (!isAiTurn()) return;

  const ai = getActivePlayer(game);
  const enemy = game.players[getOpponentId(ai.id)];

  if (!ai.factionPowerUsed) {
    useFactionPower();
  }

  let played = true;
  while (played && !game.winnerId) {
    played = false;
    const affordable = ai.hand
      .map((cardId) => getCardById(cardId))
      .filter((card) => ai.currentEnergy >= getPlayableCost(game, ai, card))
      .sort((a, b) => getPlayableCost(game, ai, b) - getPlayableCost(game, ai, a));

    for (const card of affordable) {
      if (card.type === 'support') {
        playCard(card.id);
        played = true;
        break;
      }

      if (card.type === 'unit') {
        const frontlineSlot = ai.frontline.findIndex((slot) => !slot);
        const backlineSlot = ai.backline.findIndex((slot) => !slot);
        const wantsFrontline = hasTag(card, 'tank') || hasTag(card, 'vehicle') || card.keywords.includes('charge');
        const laneName = wantsFrontline && frontlineSlot !== -1 ? 'frontline' : backlineSlot !== -1 ? 'backline' : frontlineSlot !== -1 ? 'frontline' : null;
        const slotIndex = laneName ? (laneName === 'frontline' ? frontlineSlot : backlineSlot) : -1;
        if (laneName && slotIndex !== -1) {
          playCard(card.id, laneName, slotIndex);
          played = true;
          break;
        }
      }

      if (card.type === 'command') {
        const targetIds = getAiCommandTargets(game, ai.id, card);
        if (targetIds.length || card.targetType === 'none') {
          playCard(card.id, null, null, targetIds);
          played = true;
          break;
        }
      }
    }
  }

  const aiUnits = getAllUnits(game, ai.id).filter((unit) => unit.canAttack && !unit.hasAttacked);
  aiUnits.forEach((unit) => {
    if (game.winnerId) return;
    const guards = enemy.frontline.filter((slot) => slot && hasKeyword(slot, 'guard'));
    const frontlineTargets = guards.length ? guards : enemy.frontline.filter(Boolean);
    if (frontlineTargets.length) {
      const target = frontlineTargets.sort((a, b) => a.currentHealth - b.currentHealth)[0];
      attackUnit(unit.instanceId, target.instanceId);
      return;
    }
    if (canAttackBase(game, unit)) attackBase(unit.instanceId);
  });

  if (!game.winnerId && isAiTurn()) endTurn();
}

function getAiCommandTargets(game, playerId, card) {
  const enemyUnits = getAllUnits(game, getOpponentId(playerId));
  const friendlyUnits = getAllUnits(game, playerId);
  if (card.targetType === 'enemy-unit') {
    const target = enemyUnits.sort((a, b) => a.currentHealth - b.currentHealth)[0];
    return target ? [target.instanceId] : [];
  }
  if (card.targetType === 'enemy-units') {
    return enemyUnits.slice(0, 2).map((unit) => unit.instanceId);
  }
  if (card.targetType === 'friendly-unit') {
    const target = friendlyUnits.sort((a, b) => b.currentHealth - a.currentHealth)[0];
    return target ? [target.instanceId] : [];
  }
  if (card.targetType === 'friendly-frontline') {
    return game.players[playerId].frontline.filter(Boolean).slice(0, 2).map((unit) => unit.instanceId);
  }
  return [];
}

function startGame() {
  if (!ui.p1DeckId || !ui.p2DeckId) return;
  state.game = createGame(ui.p1DeckId, ui.p2DeckId);
  ui.screen = 'battle';
  ui.selectedCardId = null;
  ui.selectedUnitId = null;
  ui.actionMode = null;
  ui.message = '轮到你行动';
  ui.turnSwitchVisible = false;
  render();
}

function launchQuickMatch(matchId) {
  const match = QUICK_MATCHES.find((item) => item.id === matchId);
  if (!match) return;

  ui.gameMode = match.mode;
  ui.p1DeckId = match.p1DeckId;
  ui.p2DeckId = match.p2DeckId;
  startGame();
}

function playSupport(game, player, card) {
  player.supports.push(card.id);
  addLog(game, `${player.name} 建立了支援：${card.name}`);
}

function buffUnit(unit, attack = 0, health = 0) {
  unit.baseAttack += attack;
  unit.baseHealth += health;
  unit.currentHealth += health;
}

function triggerCoordination(game, playerId, unit) {
  if (!hasKeyword(unit, 'coordination')) return;

  const armorUnits = getAllUnits(game, playerId).filter((candidate) => candidate.instanceId !== unit.instanceId && isArmorUnit(candidate));
  if (!armorUnits.length) return;

  const target = armorUnits.sort((a, b) => getUnitAttack(b, game) - getUnitAttack(a, game))[0];
  buffUnit(unit, 1, 1);
  buffUnit(target, 1, 1);
  addLog(game, `${unit.name} 触发协作，自己与 ${target.name} 获得 +1/+1`);
}

function markUnit(game, instanceId) {
  const found = findUnit(game, instanceId);
  if (!found) return;
  found.unit.marked = true;
  addLog(game, `${found.unit.name} 被标记`);

  const owner = game.players[getActivePlayer(game).id];
  if (owner.supports.includes('west_201') && !owner.markDrawUsed) {
    owner.markDrawUsed = true;
    drawCards(game, owner.id, 1);
    addLog(game, `${owner.name} 通过空地协调站抽了1张牌`);
  }
}

function resolveCommand(game, playerId, card, targetIds) {
  const player = game.players[playerId];
  player.commandPlayedThisTurn = true;

  switch (card.id) {
    case 'north_101':
      dealDamageToUnit(game, targetIds[0], 2);
      break;
    case 'north_102': {
      const found = findUnit(game, targetIds[0]);
      if (!found) break;
      const amount = hasTag(found.unit, 'vehicle') || hasTag(found.unit, 'tank') ? 3 : 2;
      healUnit(game, found.unit.instanceId, amount);
      break;
    }
    case 'north_103': {
      const found = findUnit(game, targetIds[0]);
      if (found && found.unit.currentHealth <= 4) {
        found.unit.currentHealth = 0;
        addLog(game, `${found.unit.name} 被定点清除`);
      }
      break;
    }
    case 'red_101': {
      const found = findUnit(game, targetIds[0]);
      if (!found) break;
      found.unit.tempAttackBonus += found.unit.lane === 'front' ? 2 : 1;
      addLog(game, `${found.unit.name} 本回合攻击力提升`);
      break;
    }
    case 'red_102': {
      const found = findUnit(game, targetIds[0]);
      if (!found) break;
      const amount = hasKeyword(found.unit, 'guard') ? 3 : 2;
      dealDamageToUnit(game, found.unit.instanceId, amount);
      break;
    }
    case 'red_103': {
      targetIds.slice(0, 2).forEach((id) => {
        const found = findUnit(game, id);
        if (found) found.unit.tempAttackBonus += 1;
      });
      addLog(game, `${player.name} 发动了全速冲锋`);
      break;
    }
    case 'west_101':
      markUnit(game, targetIds[0]);
      drawCards(game, player.id, 1);
      addLog(game, `${player.name} 通过低空侦察抽了1张牌`);
      break;
    case 'west_102': {
      const found = findUnit(game, targetIds[0]);
      if (!found) break;
      dealDamageToUnit(game, found.unit.instanceId, found.unit.marked ? 4 : 2);
      break;
    }
    case 'west_103':
      targetIds.slice(0, 2).forEach((id) => markUnit(game, id));
      drawCards(game, player.id, 1);
      addLog(game, `${player.name} 发动联合作战并抽1张牌`);
      break;
    default:
      break;
  }

  cleanupDeadUnits(game);
}

function getPlayableCost(game, player, card) {
  let cost = card.cost;
  if (player.supports.includes('red_201') && !player.lowCostDiscountUsed && card.type === 'unit' && card.cost === 2) {
    cost -= 1;
  }
  if (card.type === 'command' && player.commandDiscount) {
    cost -= player.commandDiscount;
  }
  return Math.max(0, cost);
}

function handleCardClick(cardId) {
  const game = state.game;
  if (!game || game.winnerId || isAiTurn()) return;
  const player = getActivePlayer(game);
  const card = getCardById(cardId);
  const cost = getPlayableCost(game, player, card);

  if (player.currentEnergy < cost) {
    ui.message = '能量不足，无法打出这张牌';
    render();
    return;
  }

  ui.selectedUnitId = null;
  ui.selectedCardId = cardId;
  ui.actionMode = card.type === 'support' ? 'support' : 'play';

  if (card.type === 'support') {
    playCard(cardId);
    return;
  }

  if (card.type === 'unit') {
    ui.message = '请选择部署位置';
  } else if (card.targetType === 'friendly-unit' || card.targetType === 'friendly-frontline') {
    ui.message = '请选择一个友方目标';
  } else {
    ui.message = '请选择一个目标';
  }
  render();
}

function playCard(cardId, laneName, slotIndex, targetIds = []) {
  const game = state.game;
  const player = getActivePlayer(game);
  const card = getCardById(cardId);
  const handIndex = player.hand.indexOf(cardId);
  if (handIndex === -1) return;
  const cost = getPlayableCost(game, player, card);
  if (player.currentEnergy < cost) return;

  player.currentEnergy -= cost;
  player.hand.splice(handIndex, 1);

  if (card.type === 'command' && player.commandDiscount) {
    player.commandDiscount = 0;
  }

  if (player.supports.includes('red_201') && !player.lowCostDiscountUsed && card.type === 'unit' && card.cost === 2) {
    player.lowCostDiscountUsed = true;
  }

  if (card.type === 'unit') {
    const unit = createUnitInstance(card, player.id, laneName === 'frontline' ? 'front' : 'back', slotIndex, game);
    if (card.id === 'red_006' && player.commandPlayedThisTurn) unit.canAttack = true;
    player[laneName][slotIndex] = unit;
    addLog(game, `${player.name} 部署了 ${card.name}`);
    triggerCoordination(game, player.id, unit);

    if (card.id === 'west_001') {
      ui.selectedCardId = null;
      ui.actionMode = 'west_mark_on_deploy';
      ui.message = '请选择一个敌方单位进行标记';
      ui.pendingDeployUnitId = unit.instanceId;
      render();
      return;
    }

    if (card.id === 'west_004') {
      ui.selectedCardId = null;
      ui.actionMode = 'west_bomber_on_deploy';
      ui.pendingDeployUnitId = unit.instanceId;
      ui.message = '请选择一个被标记的敌方单位';
      render();
      return;
    }

    if (card.id === 'west_005') {
      for (const enemy of getAllUnits(game, getOpponentId(player.id)).filter((u) => u.marked)) {
        dealDamageToUnit(game, enemy.instanceId, 2);
      }
      cleanupDeadUnits(game);
    }
  } else if (card.type === 'command') {
    resolveCommand(game, player.id, card, targetIds);
    player.discardPile.push(card.id);
  } else {
    playSupport(game, player, card);
    player.discardPile.push(card.id);
  }

  checkWinner(game);
  clearSelection();
  ui.message = '轮到你行动';
  render();
}

function clearSelection() {
  ui.selectedCardId = null;
  ui.selectedUnitId = null;
  ui.actionMode = null;
  ui.pendingDeployUnitId = null;
  ui.tempTargets = [];
}

function getAllUnits(game, playerId) {
  const player = game.players[playerId];
  return [...player.frontline, ...player.backline].filter(Boolean);
}

function canAttackBase(game, attacker) {
  const enemy = game.players[getOpponentId(attacker.ownerId)];
  if (game.turn === 1) return false;
  if (attacker.lane !== 'front') return false;
  return enemy.frontline.every((slot) => !slot);
}

function validateAttackTarget(game, attacker, defender) {
  const enemy = game.players[defender.ownerId];
  const guards = enemy.frontline.filter((slot) => slot && hasKeyword(slot, 'guard'));
  if (guards.length && !guards.some((unit) => unit.instanceId === defender.instanceId)) {
    return '敌方存在守卫单位，必须优先攻击它';
  }
  if (attacker.lane === 'back' && !hasKeyword(attacker, 'ranged')) {
    return '后方单位不能发起普通攻击';
  }
  return null;
}

function attackUnit(attackerId, defenderId) {
  const game = state.game;
  const foundAttacker = findUnit(game, attackerId);
  const foundDefender = findUnit(game, defenderId);
  if (!foundAttacker || !foundDefender) return;

  const attacker = foundAttacker.unit;
  const defender = foundDefender.unit;

  if (attacker.ownerId !== game.activePlayerId) {
    ui.message = '只能操作当前行动方单位';
    render();
    return;
  }
  if (attacker.hasAttacked || !attacker.canAttack) {
    ui.message = '该单位当前不能攻击';
    render();
    return;
  }

  const invalidReason = validateAttackTarget(game, attacker, defender);
  if (invalidReason) {
    ui.message = invalidReason;
    render();
    return;
  }

  let attackValue = getUnitAttack(attacker, game);
  if (attacker.cardId === 'red_004' && hasKeyword(defender, 'guard')) attackValue += 1;
  const defenseValue = getUnitAttack(defender, game);

  const dealt = applyDamage(defender, attackValue);
  const returned = applyDamage(attacker, defenseValue);

  addLog(game, `${attacker.name} 攻击了 ${defender.name}`);
  addLog(game, `${defender.name} 受到 ${dealt} 点伤害`, 'damage');
  addLog(game, `${attacker.name} 受到 ${returned} 点伤害`, 'damage');

  attacker.hasAttacked = true;
  attacker.canAttack = false;
  attacker.justPlayed = false;
  game.players[attacker.ownerId].hasAttackedThisTurn = true;

  cleanupDeadUnits(game);
  checkWinner(game);
  clearSelection();
  ui.message = '请选择下一步操作';
  render();
}

function attackBase(attackerId) {
  const game = state.game;
  const foundAttacker = findUnit(game, attackerId);
  if (!foundAttacker) return;
  const attacker = foundAttacker.unit;
  if (!canAttackBase(game, attacker)) {
    ui.message = '敌方前线仍有单位，不能攻击基地';
    render();
    return;
  }

  const enemy = game.players[getOpponentId(attacker.ownerId)];
  const damage = getUnitAttack(attacker, game);
  enemy.baseHealth -= damage;
  attacker.hasAttacked = true;
  attacker.canAttack = false;
  game.players[attacker.ownerId].hasAttackedThisTurn = true;

  addLog(game, `${attacker.name} 对敌方基地造成 ${damage} 点伤害`, 'damage');
  checkWinner(game);
  clearSelection();
  ui.message = '请选择下一步操作';
  render();
}

function checkWinner(game) {
  if (game.players.p1.baseHealth <= 0) finishGame(game, 'p2', '敌方基地被摧毁');
  if (game.players.p2.baseHealth <= 0) finishGame(game, 'p1', '敌方基地被摧毁');
}

function handleBoardSlotClick(ownerId, laneName, slotIndex) {
  const game = state.game;
  if (!game || game.winnerId || isAiTurn()) return;
  const activePlayer = getActivePlayer(game);
  const targetPlayer = game.players[ownerId];
  const slot = targetPlayer[laneName][slotIndex];

  if (ui.actionMode === 'play' && ui.selectedCardId) {
    const card = getCardById(ui.selectedCardId);
    if (card.type === 'unit') {
      if (ownerId !== activePlayer.id) {
        ui.message = '只能部署到己方区域';
      } else if (slot) {
        ui.message = '该位置已被占用';
      } else {
        playCard(ui.selectedCardId, laneName, slotIndex);
        return;
      }
      render();
      return;
    }

    if (card.type === 'command') {
      if (!slot) {
        ui.message = '请选择一个有效目标';
        render();
        return;
      }
      if (!isValidCommandTarget(card, activePlayer.id, ownerId, laneName, slot, game)) {
        ui.message = '这个目标不合法';
        render();
        return;
      }

      if (card.id === 'red_103') {
        handleMultiSelectFriendlyFrontline(slot.instanceId);
        return;
      }

      if (card.id === 'west_103') {
        handleMultiSelectEnemy(slot.instanceId);
        return;
      }

      playCard(ui.selectedCardId, null, null, [slot.instanceId]);
      return;
    }
  }

  if (ui.actionMode === 'west_mark_on_deploy') {
    if (slot && ownerId !== activePlayer.id) {
      markUnit(game, slot.instanceId);
      clearSelection();
      ui.message = '轮到你行动';
      render();
      return;
    }
  }

  if (ui.actionMode === 'west_bomber_on_deploy') {
    if (slot && ownerId !== activePlayer.id && slot.marked) {
      dealDamageToUnit(game, slot.instanceId, 2);
      cleanupDeadUnits(game);
      clearSelection();
      ui.message = '轮到你行动';
      render();
      return;
    }
  }

  if (slot && ownerId === activePlayer.id) {
    if (slot.hasAttacked || !slot.canAttack) {
      ui.message = slot.justPlayed ? '该单位刚刚部署，且没有突击' : '该单位本回合已行动';
      render();
      return;
    }
    ui.selectedUnitId = slot.instanceId;
    ui.selectedCardId = null;
    ui.actionMode = 'attack';
    ui.message = '请选择攻击目标';
    render();
    return;
  }

  if (slot && ownerId !== activePlayer.id && ui.actionMode === 'attack' && ui.selectedUnitId) {
    attackUnit(ui.selectedUnitId, slot.instanceId);
  }
}

function handleBaseClick(ownerId) {
  const game = state.game;
  if (!game || game.winnerId || isAiTurn()) return;
  if (ownerId === game.activePlayerId) return;
  if (ui.actionMode === 'attack' && ui.selectedUnitId) {
    attackBase(ui.selectedUnitId);
  }
}

function handleMultiSelectFriendlyFrontline(unitId) {
  if (!ui.tempTargets) ui.tempTargets = [];
  if (!ui.tempTargets.includes(unitId)) ui.tempTargets.push(unitId);
  ui.message = `已选择 ${ui.tempTargets.length}/2 个前线单位，再选一个或再次点击手牌确认`;
  render();
}

function handleMultiSelectEnemy(unitId) {
  if (!ui.tempTargets) ui.tempTargets = [];
  if (!ui.tempTargets.includes(unitId)) ui.tempTargets.push(unitId);
  ui.message = `已选择 ${ui.tempTargets.length}/2 个敌方单位，再选一个或再次点击手牌确认`;
  render();
}

function isValidCommandTarget(card, activePlayerId, ownerId, laneName, slot, game) {
  if (card.targetType === 'enemy-unit' || card.targetType === 'enemy-units') return ownerId !== activePlayerId;
  if (card.targetType === 'friendly-unit') return ownerId === activePlayerId;
  if (card.targetType === 'friendly-frontline') return ownerId === activePlayerId && laneName === 'frontline';
  return true;
}

function endTurn() {
  const game = state.game;
  if (!game || game.winnerId) return;

  const current = getActivePlayer(game);
  resolveEndOfTurnEffects(game, current.id);
  applyFrontlinePressure(game, current.id);
  if (game.winnerId) {
    clearSelection();
    ui.message = '战斗结束';
    render();
    return;
  }
  clearTemporaryEffects(game, 'p1');
  clearTemporaryEffects(game, 'p2');

  const nextId = getOpponentId(current.id);
  game.activePlayerId = nextId;
  if (nextId === 'p1') game.turn += 1;

  const next = game.players[nextId];
  next.maxEnergy = Math.min(10, next.maxEnergy + 1);
  next.currentEnergy = next.maxEnergy;
  next.commandPlayedThisTurn = false;
  next.hasAttackedThisTurn = false;
  next.markDrawUsed = false;
  next.lowCostDiscountUsed = false;
  next.factionPowerUsed = false;
  next.commandDiscount = 0;
  refreshUnits(game, nextId);
  resolveStartOfTurnEffects(game, nextId);
  drawCards(game, nextId, 1);
  checkWinner(game);

  clearSelection();

  if (state.aiEnabled && nextId === state.aiPlayerId) {
    ui.message = 'AI 正在部署部队...';
    ui.turnSwitchVisible = false;
    render();
    scheduleAiTurn();
    return;
  }

  ui.message = '请把设备交给对方后点击继续';
  ui.turnSwitchVisible = true;
  render();
}

function resolveEndOfTurnEffects(game, playerId) {
  const player = game.players[playerId];
  const medics = getAllUnits(game, playerId).filter((unit) => unit.cardId === 'north_004');
  for (const medic of medics) {
    const injured = getAllUnits(game, playerId).find((unit) => unit.currentHealth < unit.baseHealth);
    if (injured) healUnit(game, injured.instanceId, 1);
  }
}

function clearTemporaryEffects(game, playerId) {
  for (const unit of getAllUnits(game, playerId)) {
    unit.tempAttackBonus = 0;
    unit.tempDamageReduction = 0;
    unit.marked = false;
  }
  game.players[playerId].commandDiscount = 0;
}

function refreshUnits(game, playerId) {
  for (const unit of getAllUnits(game, playerId)) {
    unit.hasAttacked = false;
    unit.canAttack = true;
    unit.justPlayed = false;
  }
}

function resolveStartOfTurnEffects(game, playerId) {
  const player = game.players[playerId];
  if (player.supports.includes('north_201') && countUnits(player, 'frontline') >= 2) {
    player.currentEnergy += 1;
    addLog(game, `${player.name} 从前线补给站获得了1点额外能量`);
  }
}

function applyFrontlinePressure(game, playerId) {
  const player = game.players[playerId];
  const enemy = game.players[getOpponentId(playerId)];
  const ownFrontline = countUnits(player, 'frontline');
  const enemyFrontline = countUnits(enemy, 'frontline');

  if (ownFrontline < 2 || ownFrontline <= enemyFrontline) return;

  enemy.baseHealth -= 1;
  addLog(game, `${player.name} 取得前线压制，对敌方基地造成 1 点伤害`, 'damage');
  checkWinner(game);
}

function useFactionPower() {
  const game = state.game;
  if (!game || game.winnerId || (isAiTurn() && game.activePlayerId !== state.aiPlayerId)) return;

  const player = getActivePlayer(game);
  if (player.factionPowerUsed) return;

  if (player.deck.faction === 'north') {
    const units = getAllUnits(game, player.id);
    const target = units.find((unit) => hasTag(unit, 'vehicle') || hasTag(unit, 'tank')) || units[0];
    if (!target) {
      ui.message = '场上没有可执行突进的单位';
      render();
      return;
    }
    target.tempAttackBonus += 1;
    target.tempDamageReduction += 1;
    if (!target.hasAttacked) target.canAttack = true;
    addLog(game, `${player.name} 发动闪击指挥，强化了 ${target.name}`);
    ui.message = `${target.name} 获得 +1 攻击，并在本回合更难被击穿`;
  } else if (player.deck.faction === 'red') {
    const frontlineUnits = player.frontline.filter(Boolean);
    if (!frontlineUnits.length) {
      ui.message = '前线没有单位，无法发动总攻';
      render();
      return;
    }
    frontlineUnits.forEach((unit) => {
      unit.tempAttackBonus += 1;
      if (!unit.hasAttacked) unit.canAttack = true;
    });
    addLog(game, `${player.name} 发动全线冲锋，前线火力提升`);
    ui.message = '你的前线单位本回合攻击力 +1';
  } else if (player.deck.faction === 'west') {
    drawCards(game, player.id, 1);
    if (game.winnerId) {
      render();
      return;
    }
    player.commandDiscount = 1;
    addLog(game, `${player.name} 发动战场补给，抽 1 张牌且下一张指令牌费用 -1`);
    ui.message = '已抽 1 张牌，你本回合下一张指令牌费用 -1';
  }

  player.factionPowerUsed = true;
  render();
}

function useBonusEnergy() {
  const game = state.game;
  if (!game || isAiTurn()) return;
  const player = getActivePlayer(game);
  if (!player.hasBonusEnergy || player.usedBonusEnergy) return;
  player.currentEnergy += 1;
  player.usedBonusEnergy = true;
  addLog(game, `${player.name} 使用了战术补给`);
  ui.message = '获得1点额外能量';
  render();
}

function render() {
  syncUrlState();
  app.innerHTML = '';
  modalRoot.innerHTML = '';

  if (ui.screen === 'home') {
    app.innerHTML = renderHome();
    bindHomeEvents();
    return;
  }

  if (ui.screen === 'decks') {
    app.innerHTML = renderDeckSelect();
    bindDeckEvents();
    return;
  }

  if (ui.screen === 'intel') {
    app.innerHTML = renderIntelScreen();
    bindIntelEvents();
    return;
  }

  app.innerHTML = renderBattle();
  bindBattleEvents();
  renderModal();
}

function renderHome() {
  const quickStartUrl = buildShareUrl({
    mode: 'pve',
    p1DeckId: ui.p1DeckId || DEFAULT_SHARE_SETUP.p1DeckId,
    p2DeckId: ui.p2DeckId || DEFAULT_SHARE_SETUP.p2DeckId,
    screen: 'battle',
    autostart: true
  });

  return `
    <section class="hero hero-shell">
      <div class="hero-card panel">
        <p class="eyebrow">tactical card prototype</p>
        <h1>钢铁战线</h1>
        <p class="subtitle">二战风格战术卡牌对战</p>
        <div class="hero-copy">选择卡组，部署部队，争夺前线。在钢铁与火力的交锋中，率先摧毁敌方基地。现在发一个链接出去，同学也能直接进 AI 试玩。</div>
        <div class="hero-actions">
          <button class="btn btn-primary" data-action="quick-match" data-match-id="starter">立即试玩</button>
          <button class="btn btn-secondary" data-action="go-decks">自选卡组</button>
          <button class="btn btn-secondary" data-action="go-intel">阵营与词条</button>
          <button class="btn btn-accent" data-action="copy-share">复制试玩链接</button>
        </div>
        <div class="quick-match-grid">
          ${QUICK_MATCHES.map((match) => `
            <button class="quick-match-card panel" data-action="quick-match" data-match-id="${match.id}">
              <span class="state-chip">${match.mode === 'pve' ? 'AI 对战' : '双人对战'}</span>
              <strong>${match.label}</strong>
              <p>${match.description}</p>
            </button>
          `).join('')}
        </div>
        <div class="onboarding-grid">
          <article class="onboarding-card panel">
            <div class="section-label">30 秒上手</div>
            <strong>试玩时只记三件事</strong>
            <p>先下单位站住前线，再用战术牌解场，最后集中火力打掉对面基地。</p>
          </article>
          <article class="onboarding-card panel">
            <div class="section-label">推荐玩法</div>
            <strong>第一次先打 AI</strong>
            <p>先点“立即试玩”，熟悉出牌和攻击节奏，再去自选卡组或双人对打。</p>
          </article>
          <article class="onboarding-card panel">
            <div class="section-label">适合分享</div>
            <strong>把链接直接发给同学</strong>
            <p>对方打开链接后会直接进对局，不需要重新配模式和卡组。</p>
          </article>
        </div>
        <div class="share-strip panel">
          <div>
            <div class="section-label">一键分享</div>
            <strong>同学打开链接后可直接进入 AI 对战</strong>
          </div>
          <div class="share-url">${quickStartUrl}</div>
        </div>
        <div class="feature-list">
          <span class="feature-tag">五大阵营设定已接入网站</span>
          <span class="feature-tag">每阵营 40 张资料卡</span>
          <span class="feature-tag">支持单人 AI 对战</span>
          <span class="feature-tag">链接可直达试玩</span>
        </div>
      </div>
    </section>
  `;
}

function renderDeckCard(deckId, selectedFor) {
  const deck = getDeckById(deckId);
  const selected = selectedFor === deckId;
  return `
    <button class="deck-card panel ${deck.faction} ${selected ? 'selected' : ''}" data-deck-id="${deckId}">
      <div class="deck-meta">${deck.factionName}</div>
      <h3>${deck.name}</h3>
      <p class="deck-desc">${deck.description}</p>
      <div class="deck-tags">${deck.tags.map((tag) => `<span class="deck-tag">${tag}</span>`).join('')}</div>
      <div class="deck-footer">
        <span class="deck-meta">难度：${deck.difficulty}</span>
        <span class="state-chip">${selected ? '已选择' : '点击选择'}</span>
      </div>
    </button>
  `;
}

function renderDeckSelect() {
  return `
    <section class="screen">
      <header class="page-header panel">
        <p class="eyebrow">deck select</p>
        <h2 class="page-title">选择你的卡组</h2>
        <p>当前对战仍基于三套原型卡组，但现在支持玩家对玩家和玩家对 AI 两种模式。</p>
        <div class="share-strip share-strip-compact">
          <div>
            <div class="section-label">分享当前配置</div>
            <strong>复制后，同学可以直接打开这一局 AI 试玩</strong>
          </div>
          <button class="btn btn-accent" data-action="copy-share">复制链接</button>
        </div>
        <div class="mode-switch">
          <button class="btn ${ui.gameMode === 'pvp' ? 'btn-primary' : 'btn-secondary'}" data-action="mode-pvp">双人对战</button>
          <button class="btn ${ui.gameMode === 'pve' ? 'btn-primary' : 'btn-secondary'}" data-action="mode-pve">AI 对战</button>
        </div>
      </header>

      <div class="deck-sections">
        <section class="deck-section panel" data-player="p1">
          <div class="deck-section-header">
            <div>
              <div class="section-label">玩家1选择卡组</div>
              <strong>${ui.p1DeckId ? getDeckById(ui.p1DeckId).name : '尚未选择'}</strong>
            </div>
          </div>
          <div class="deck-grid">
            ${Object.keys(DECKS).map((deckId) => renderDeckCard(deckId, ui.p1DeckId)).join('')}
          </div>
        </section>

        <section class="deck-section panel" data-player="p2">
          <div class="deck-section-header">
            <div>
              <div class="section-label">${ui.gameMode === 'pve' ? 'AI 选择卡组' : '玩家2选择卡组'}</div>
              <strong>${ui.p2DeckId ? getDeckById(ui.p2DeckId).name : '尚未选择'}</strong>
            </div>
          </div>
          <div class="deck-grid">
            ${Object.keys(DECKS).map((deckId) => renderDeckCard(deckId, ui.p2DeckId)).join('')}
          </div>
        </section>
      </div>

      <div class="deck-actions" style="margin-top: 18px; justify-content: flex-end;">
        <button class="btn btn-secondary" data-action="back-home">返回首页</button>
        <button class="btn btn-secondary" data-action="go-intel">查看五阵营设定</button>
        <button class="btn btn-primary" data-action="start-game" ${!ui.p1DeckId || !ui.p2DeckId ? 'disabled' : ''}>开始对战</button>
      </div>
    </section>
  `;
}

function renderFactionPreviewCard(faction) {
  return `
    <article class="faction-preview panel ${faction.id}">
      <div class="faction-preview-top">
        <div>
          <div class="section-label">${faction.name}</div>
          <h3>${faction.title}</h3>
        </div>
        <span class="state-chip">专属词条：${faction.keyword}</span>
      </div>
      <p class="faction-theme">${faction.theme}</p>
      <div class="keyword-block">
        <strong>${faction.keyword}</strong>
        <p>${faction.keywordText}</p>
      </div>
      <div class="sample-unit">
        <div class="sample-unit-head">
          <strong>${faction.sample.name}</strong>
          <span>${faction.sample.cost}费 ${faction.sample.stats}</span>
        </div>
        <div class="deck-meta">${faction.sample.type}</div>
        <p>${faction.sample.text}</p>
      </div>
    </article>
  `;
}

function getFactionClassByName(name) {
  return {
    '德国': 'germany',
    '美国': 'america',
    '日本': 'japan',
    '中国': 'china',
    '苏联': 'soviet'
  }[name] || '';
}

function renderKeywordItem(item) {
  return `
    <article class="keyword-item panel">
      <strong>${item.name}</strong>
      <p>${item.text}</p>
    </article>
  `;
}

function renderIntelScreen() {
  return `
    <section class="screen intel-layout">
      <header class="page-header panel">
        <p class="eyebrow">worldbook</p>
        <h2 class="page-title">钢铁战线资料库</h2>
        <p>五个阵营、九个词条、营级番号卡牌骨架，已经正式接进网站展示层。</p>
      </header>

      <section class="panel intel-summary">
        <div>
          <div class="section-label">当前状态</div>
          <strong>阵营设定、词条规则、代表卡已入站</strong>
          <p>试玩对战仍是三套首发原型卡组，但资料库已经改成你们定下来的五阵营方案，方便继续往正式版扩。</p>
        </div>
        <div class="feature-list intel-tags">
          <span class="feature-tag">5 个阵营</span>
          <span class="feature-tag">5 专属 + 4 公共词条</span>
          <span class="feature-tag">营级番号命名</span>
          <span class="feature-tag">代表卡预览</span>
        </div>
      </section>

      <section>
        <div class="section-label" style="margin-bottom:10px;">五阵营蓝图</div>
        <div class="faction-preview-grid">
          ${FACTION_BLUEPRINTS.map((faction) => renderFactionPreviewCard(faction)).join('')}
        </div>
      </section>

      <section>
        <div class="section-label" style="margin-bottom:10px;">公共词条</div>
        <div class="keyword-grid">
          ${COMMON_KEYWORDS.map((item) => renderKeywordItem(item)).join('')}
        </div>
      </section>

      <section class="panel intel-cards-panel">
        <div class="section-label">资料库 · 第一批卡牌</div>
        <div class="feature-list intel-tags">
          <span class="feature-tag">⛑ 第一批卡牌</span>
          <span class="feature-tag">统一角标，方便后续整改</span>
          ${FACTION_BLUEPRINTS.map((faction) => `<span class="feature-tag">${faction.name} ${SITE_CARD_LIBRARY.filter((cardInfo) => cardInfo.faction === faction.name).length} 张</span>`).join('')}
        </div>
        <section class="panel intel-batch-panel">
          <div class="intel-batch-head">
            <div>
              <div class="section-label">批次归档</div>
              <strong>第一批卡牌档案</strong>
            </div>
            <span class="batch-badge-large">⛑</span>
          </div>
          <p class="intel-card-effect">这一批卡统一归档为第一批卡牌，右下角使用士兵头盔角标。以后新增第二批、第三批时，也可沿用同样结构，通过不同角标快速区分来源与整改状态。</p>
        </section>
        ${FACTION_BLUEPRINTS.map((faction) => `
          <section class="intel-faction-section">
            <div class="intel-faction-title">${faction.name} · 第一批卡池</div>
            <div class="intel-card-grid">
              ${SITE_CARD_LIBRARY.filter((cardInfo) => cardInfo.faction === faction.name).map((cardInfo) => `
                <article class="intel-card-item ${getFactionClassByName(cardInfo.faction)}">
                  <div class="intel-card-head">
                    <span class="state-chip">${cardInfo.rarity}</span>
                    <span class="state-chip">${cardInfo.type}</span>
                  </div>
                  <h3>${cardInfo.name}</h3>
                  <div class="deck-meta">${cardInfo.cost}费 · ${cardInfo.stats}</div>
                  <div class="card-keywords">${cardInfo.keywords.map((keyword) => `<span class="keyword-pill">${keyword}</span>`).join('')}</div>
                  <p class="intel-card-effect">${cardInfo.effect}</p>
                  <div class="intel-card-batch-mark" title="${cardInfo.batch}">${cardInfo.badge}</div>
                </article>
              `).join('')}
            </div>
          </section>
        `).join('')}
      </section>

      <div class="deck-actions" style="margin-top: 18px; justify-content: flex-end;">
        <button class="btn btn-secondary" data-action="back-home">返回首页</button>
        <button class="btn btn-primary" data-action="go-decks">去试玩原型</button>
      </div>
    </section>
  `;
}

function renderBattle() {
  const game = state.game;
  const active = getActivePlayer(game);
  const opponent = getOpponentPlayer(game);
  return `
    <section class="screen battle-layout">
      <header class="battle-topbar panel">
        <div>
          <p class="eyebrow">steel front</p>
          <strong>战术推演台</strong>
        </div>
        <div class="base-meta">
          <span>回合 ${game.turn}</span>
          <span>阶段：${game.phase}</span>
          <span>行动方：${active.name}</span>
        </div>
      </header>

      <section class="base-grid">
        ${renderBasePanel(opponent, false)}
        ${renderBasePanel(active, true)}
      </section>

      ${renderBoardRow('敌方后方', opponent.backline, opponent.id, 'backline')}
      ${renderBoardRow('敌方前线', opponent.frontline, opponent.id, 'frontline')}
      ${renderCenterPanel(game, active)}
      ${renderBoardRow('我方前线', active.frontline, active.id, 'frontline')}
      ${renderBoardRow('我方后方', active.backline, active.id, 'backline')}
      ${renderHandPanel(active)}
      ${renderActionBar(active)}
    </section>
  `;
}

function renderBasePanel(player, isActive) {
  return `
    <article class="base-panel panel">
      <div class="base-panel-header">
        <div>
          <div class="label">${isActive ? '当前行动方' : '对手'}</div>
          <strong>${player.name}</strong>
          <div class="deck-meta">${player.deck.name}</div>
        </div>
        <div class="base-value">${player.baseHealth}</div>
      </div>
      <div class="base-meta">
        <span>基地血量</span>
        <span>能量 ${player.currentEnergy}/${player.maxEnergy}</span>
        <span>手牌 ${player.hand.length}</span>
        <span>牌库 ${player.drawPile.length}</span>
      </div>
      ${!isActive ? `<div style="margin-top:12px"><button class="btn btn-secondary" data-base-target="${player.id}">攻击基地</button></div>` : ''}
    </article>
  `;
}

function renderBoardRow(title, units, ownerId, laneName) {
  return `
    <section class="board-row panel">
      <div class="row-title">${title}</div>
      <div class="board-row-grid">
        ${units.map((unit, index) => renderBoardSlot(unit, ownerId, laneName, index)).join('')}
      </div>
    </section>
  `;
}

function renderBoardSlot(unit, ownerId, laneName, slotIndex) {
  const classes = ['board-slot'];
  if (!unit && isDeployable(ownerId, laneName)) classes.push('deployable');
  if (unit && isHighlightedTarget(unit, ownerId, laneName)) classes.push('highlighted');
  if (unit && ui.selectedUnitId === unit.instanceId) classes.push('selected');

  return `
    <button class="${classes.join(' ')}" data-slot-owner="${ownerId}" data-slot-lane="${laneName}" data-slot-index="${slotIndex}">
      ${unit ? renderCardMini(unit) : '<div class="slot-empty">空位</div>'}
    </button>
  `;
}

function renderCardMini(unit) {
  const game = state.game;
  const attack = getUnitAttack(unit, game);
  const keywords = unit.keywords.map((item) => `<span class="keyword-pill">${keywordLabel(item)}</span>`).join('');
  const stateText = unit.hasAttacked ? '已行动' : unit.canAttack ? '可攻击' : '待命';
  return `
    <div class="card-mini ${unit.marked ? 'marked' : ''}">
      <div>
        <div class="card-mini-name">${unit.name}</div>
        <div class="card-mini-pills">${keywords}</div>
      </div>
      <div>
        <div class="card-mini-stats"><span>${attack}攻</span><span>${unit.currentHealth}血</span></div>
        <div class="card-mini-state">${stateText}</div>
      </div>
    </div>
  `;
}

function getFactionPowerMeta(player) {
  if (player.deck.faction === 'north') {
    return {
      name: '闪击指挥',
      description: '强化 1 个己方单位：+1 攻击，并获得临时防护。优先强化载具。'
    };
  }
  if (player.deck.faction === 'red') {
    return {
      name: '全线冲锋',
      description: '所有己方前线单位本回合攻击力 +1，强化抢节奏能力。'
    };
  }
  return {
    name: '战场补给',
    description: '抽 1 张牌，你本回合下一张指令牌费用 -1。'
  };
}

function renderCenterPanel(game, active) {
  const power = getFactionPowerMeta(active);
  const frontlineDelta = countUnits(active, 'frontline') - countUnits(getOpponentPlayer(game), 'frontline');
  return `
    <section class="center-panel">
      <article class="panel" style="padding:14px;">
        <div class="label">当前态势</div>
        <div class="turn-status">
          <div>回合：${game.turn}</div>
          <div>阶段：${game.phase}</div>
          <div>行动方：${active.name}</div>
          <div class="power-card">
            <strong>${power.name}</strong>
            <div>${power.description}</div>
            <div class="power-hint">前线差值：${frontlineDelta >= 0 ? '+' : ''}${frontlineDelta}；若你回合结束时前线更多且至少有 2 个单位，会触发 1 点前线压制伤害。</div>
          </div>
          <div style="margin-top:10px;color:var(--text-muted);">${ui.message}</div>
        </div>
      </article>
      <article class="panel" style="padding:14px;">
        <div class="label">战斗日志</div>
        <div class="log-list">
          ${game.logs.slice(-8).map((log) => `<div class="log-entry ${log.type}">${log.text}</div>`).join('')}
        </div>
      </article>
    </section>
  `;
}

function renderHandPanel(player) {
  return `
    <section class="hand-panel panel">
      <div class="section-label">我方手牌</div>
      <div class="hand-cards">
        ${player.hand.map((cardId) => renderCardView(cardId, player)).join('')}
      </div>
    </section>
  `;
}

function renderCardView(cardId, player) {
  const card = getCardById(cardId);
  const selected = ui.selectedCardId === cardId;
  const cost = getPlayableCost(state.game, player, card);
  const disabled = player.currentEnergy < cost;
  return `
    <button class="card-view ${card.faction} ${selected ? 'selected' : ''} ${disabled ? 'disabled' : ''}" data-card-id="${cardId}">
      <div class="card-top">
        <div class="card-cost">${cost}</div>
        <div class="card-type">${card.type}</div>
      </div>
      <div class="card-name">${card.name}</div>
      <div class="card-faction">${getDeckById(player.deckId).factionName}</div>
      <div class="card-keywords">${(card.keywords || []).map((item) => `<span class="keyword-pill">${keywordLabel(item)}</span>`).join('')}</div>
      <div class="card-text">${card.effectText}</div>
      ${card.type === 'unit' ? `<div class="card-stats"><span>${card.attack}攻</span><span>${card.health}血</span></div>` : ''}
    </button>
  `;
}

function renderActionBar(active) {
  const power = getFactionPowerMeta(active);
  const locked = isAiTurn();
  return `
    <section class="action-bar panel">
      <div class="action-text">${ui.message || '轮到你行动'}</div>
      <div class="action-buttons">
        <button class="btn btn-secondary" data-action="cancel-selection" ${locked ? 'disabled' : ''}>取消选择</button>
        <button class="btn btn-accent" data-action="faction-power" ${active.factionPowerUsed || locked ? 'disabled' : ''}>${power.name}</button>
        ${active.hasBonusEnergy && !active.usedBonusEnergy ? `<button class="btn btn-accent" data-action="bonus-energy" ${locked ? 'disabled' : ''}>战术补给</button>` : ''}
        <button class="btn btn-primary" data-action="end-turn" ${locked ? 'disabled' : ''}>结束回合</button>
      </div>
    </section>
  `;
}

function renderModal() {
  const game = state.game;
  if (!game) return;

  if (game.winnerId) {
    const winner = game.players[game.winnerId];
    modalRoot.innerHTML = `
      <div class="modal-overlay">
        <div class="modal-card panel">
          <p class="eyebrow">战斗结束</p>
          <h2>${winner.id === 'p1' ? '玩家1获胜' : '玩家2获胜'}</h2>
          <p>${game.winnerReason}</p>
          <div class="modal-actions">
            <button class="btn btn-accent" data-action="rematch">再来一局</button>
            <button class="btn btn-secondary" data-action="back-decks">返回选卡组</button>
          </div>
        </div>
      </div>
    `;
    bindModalEvents();
    return;
  }

  if (ui.turnSwitchVisible) {
    const active = getActivePlayer(game);
    modalRoot.innerHTML = `
      <div class="modal-overlay">
        <div class="modal-card panel">
          <p class="eyebrow">回合切换</p>
          <h2>轮到 ${active.name}</h2>
          <p>请把设备交给对方后点击继续。</p>
          <div class="modal-actions">
            <button class="btn btn-accent" data-action="close-turn-switch">继续</button>
          </div>
        </div>
      </div>
    `;
    bindModalEvents();
  }
}

function keywordLabel(keyword) {
  return {
    guard: '守卫',
    charge: '突击',
    ranged: '远程',
    armor1: '装甲1',
    coordination: '协作'
  }[keyword] || keyword;
}

function isDeployable(ownerId, laneName) {
  if (ui.actionMode !== 'play' || !ui.selectedCardId) return false;
  const game = state.game;
  const active = getActivePlayer(game);
  const card = getCardById(ui.selectedCardId);
  return card.type === 'unit' && ownerId === active.id;
}

function isHighlightedTarget(unit, ownerId) {
  if (!state.game) return false;
  if (ui.actionMode === 'attack' && ui.selectedUnitId && ownerId !== state.game.activePlayerId) return true;
  if (ui.actionMode === 'play' && ui.selectedCardId) {
    const card = getCardById(ui.selectedCardId);
    if (card.type === 'command') {
      if (card.targetType === 'enemy-unit' || card.targetType === 'enemy-units') return ownerId !== state.game.activePlayerId;
      if (card.targetType === 'friendly-unit' || card.targetType === 'friendly-frontline') return ownerId === state.game.activePlayerId;
    }
  }
  if (ui.actionMode === 'west_mark_on_deploy' || ui.actionMode === 'west_bomber_on_deploy') {
    return ownerId !== state.game.activePlayerId;
  }
  return false;
}

function bindHomeEvents() {
  app.querySelector('[data-action="go-decks"]').addEventListener('click', () => {
    ui.screen = 'decks';
    render();
  });
  app.querySelector('[data-action="go-intel"]').addEventListener('click', () => {
    ui.screen = 'intel';
    render();
  });
  app.querySelector('[data-action="copy-share"]').addEventListener('click', () => copyQuickStartLink());
  app.querySelectorAll('[data-action="quick-match"]').forEach((button) => {
    button.addEventListener('click', () => launchQuickMatch(button.dataset.matchId));
  });
}

function bindIntelEvents() {
  app.querySelector('[data-action="back-home"]').addEventListener('click', () => {
    ui.screen = 'home';
    render();
  });

  app.querySelector('[data-action="go-decks"]').addEventListener('click', () => {
    ui.screen = 'decks';
    render();
  });
}

function bindDeckEvents() {
  const sections = app.querySelectorAll('.deck-section');
  sections.forEach((section) => {
    const player = section.dataset.player;
    section.querySelectorAll('.deck-card').forEach((cardEl) => {
      cardEl.addEventListener('click', () => {
        if (player === 'p1') ui.p1DeckId = cardEl.dataset.deckId;
        else ui.p2DeckId = cardEl.dataset.deckId;
        render();
      });
    });
  });

  app.querySelector('[data-action="mode-pvp"]').addEventListener('click', () => {
    ui.gameMode = 'pvp';
    render();
  });

  app.querySelector('[data-action="mode-pve"]').addEventListener('click', () => {
    ui.gameMode = 'pve';
    if (!ui.p2DeckId) ui.p2DeckId = Object.keys(DECKS)[1];
    render();
  });

  app.querySelector('[data-action="back-home"]').addEventListener('click', () => {
    ui.screen = 'home';
    render();
  });

  app.querySelector('[data-action="go-intel"]').addEventListener('click', () => {
    ui.screen = 'intel';
    render();
  });

  app.querySelector('[data-action="start-game"]').addEventListener('click', startGame);
  app.querySelector('[data-action="copy-share"]').addEventListener('click', copyQuickStartLink);
}

function bindBattleEvents() {
  app.querySelectorAll('[data-card-id]').forEach((el) => {
    el.addEventListener('click', () => {
      const cardId = el.dataset.cardId;
      if ((ui.actionMode === 'play' || ui.actionMode === 'support') && ui.selectedCardId === cardId) {
        const card = getCardById(cardId);
        if (card.id === 'red_103' && ui.tempTargets?.length) {
          playCard(cardId, null, null, ui.tempTargets);
          ui.tempTargets = [];
          return;
        }
        if (card.id === 'west_103' && ui.tempTargets?.length) {
          playCard(cardId, null, null, ui.tempTargets);
          ui.tempTargets = [];
          return;
        }
      }
      ui.tempTargets = [];
      handleCardClick(cardId);
    });
  });

  app.querySelectorAll('[data-slot-owner]').forEach((el) => {
    el.addEventListener('click', () => {
      handleBoardSlotClick(el.dataset.slotOwner, el.dataset.slotLane, Number(el.dataset.slotIndex));
    });
  });

  app.querySelectorAll('[data-base-target]').forEach((el) => {
    el.addEventListener('click', () => handleBaseClick(el.dataset.baseTarget));
  });

  app.querySelector('[data-action="cancel-selection"]').addEventListener('click', () => {
    clearSelection();
    ui.tempTargets = [];
    ui.message = '轮到你行动';
    render();
  });

  app.querySelector('[data-action="end-turn"]').addEventListener('click', endTurn);

  const factionPowerBtn = app.querySelector('[data-action="faction-power"]');
  if (factionPowerBtn) factionPowerBtn.addEventListener('click', useFactionPower);

  const bonusBtn = app.querySelector('[data-action="bonus-energy"]');
  if (bonusBtn) bonusBtn.addEventListener('click', useBonusEnergy);
}

function bindModalEvents() {
  const rematch = modalRoot.querySelector('[data-action="rematch"]');
  if (rematch) {
    rematch.addEventListener('click', startGame);
  }

  const backDecks = modalRoot.querySelector('[data-action="back-decks"]');
  if (backDecks) {
    backDecks.addEventListener('click', () => {
      state.game = null;
      ui.screen = 'decks';
      clearSelection();
      ui.turnSwitchVisible = false;
      render();
    });
  }

  const closeSwitch = modalRoot.querySelector('[data-action="close-turn-switch"]');
  if (closeSwitch) {
    closeSwitch.addEventListener('click', () => {
      ui.turnSwitchVisible = false;
      ui.message = '轮到你行动';
      render();
    });
  }
}
