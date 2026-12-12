export interface Word {
  readonly term: string
  readonly pronunciation: string
  readonly meaning: string
  readonly sentence: string
  readonly translation: string
}

export const words: readonly Word[] = [
  {
    term: 'wander',
    pronunciation: '/ˈwɑːndər/',
    meaning: 'v. 漫步，闲逛',
    sentence: 'I love to wander through the quiet streets.',
    translation: '我喜欢在静谧的街道上漫步。',
  },
  {
    term: 'journey',
    pronunciation: '/ˈdʒɝːni/',
    meaning: 'n. 旅程，旅行',
    sentence: 'The journey began at sunrise.',
    translation: '旅程从日出时开始。',
  },
  {
    term: 'explore',
    pronunciation: '/ɪkˈsplɔːr/',
    meaning: 'v. 探索，探访',
    sentence: 'We took a day to explore the island.',
    translation: '我们花了一天时间探索这座岛。',
  },
  {
    term: 'trail',
    pronunciation: '/treɪl/',
    meaning: 'n. 小径，步道',
    sentence: 'This trail leads to a hidden lake.',
    translation: '这条小径通往一座隐秘的湖泊。',
  },
  {
    term: 'summit',
    pronunciation: '/ˈsʌmɪt/',
    meaning: 'n. 山顶，顶峰',
    sentence: 'We reached the summit before noon.',
    translation: '我们在中午前到达了山顶。',
  },
  {
    term: 'breeze',
    pronunciation: '/briːz/',
    meaning: 'n. 微风，和风',
    sentence: 'A cool breeze came off the lake.',
    translation: '湖面吹来一阵凉风。',
  },
  {
    term: 'valley',
    pronunciation: '/ˈvæli/',
    meaning: 'n. 山谷，溪谷',
    sentence: 'A river winds through the valley.',
    translation: '一条河蜿蜒流过山谷。',
  },
  {
    term: 'shelter',
    pronunciation: '/ˈʃeltər/',
    meaning: 'n. 遮蔽处，避难所',
    sentence: 'We found shelter under a large tree.',
    translation: '我们在一棵大树下找到了避雨的地方。',
  },
  {
    term: 'horizon',
    pronunciation: '/həˈraɪzən/',
    meaning: 'n. 地平线',
    sentence: 'The sun sank below the horizon.',
    translation: '太阳落到了地平线下。',
  },
  {
    term: 'souvenir',
    pronunciation: '/ˌsuːvəˈnɪr/',
    meaning: 'n. 纪念品',
    sentence: 'I kept the ticket as a souvenir.',
    translation: '我留下这张票作为纪念。',
  },
]
