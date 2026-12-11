import type { Lang } from './config';

export const uiText = {
  en: {
    nav: {
      kl: 'KL',
      pj: 'PJ',
      launches: 'New Launches',
      listings: 'Listings',
      tools: 'Calculators',
      valuation: 'Valuation',
      selling: 'Selling',
      results: 'Results',
      about: 'About',
      contact: 'Contact',
      join: 'Join Team',
    },
    cta: {
      bookChat: 'Get My Free 1-Page Roadmap',
      tryCalculators: 'Check My DSR & Stamp Duty',
      whatsappUs: 'WhatsApp us',
      waHeroMsg: 'Hi, I would like a free 30-min KL/PJ property roadmap consultation.',
      waFloatingMsg: 'Hi, I found your website and would like to ask about KL / PJ property.',
      waValuationMsg: 'Hi, I would like a free home valuation for my KL/PJ property.',
    },
    home: {
      toursTitle: 'Latest KL & PJ Home Tours',
      toursSub: 'Tap any short video to watch on Instagram, TikTok, Xiaohongshu or YouTube',
      followMore: 'Follow on Instagram',
      whatWeDoEyebrow: 'WHAT WE DO',
      whatWeDoEyebrowSolo: 'HOW I HELP',
      whatWeDoTitle: 'One clear roadmap for your whole property journey',
      roadmapTitle: 'Your 5-to-10-year KL & PJ property roadmap',
      roadmapDesc:
        'Before you pay a single booking fee, we map your DSR, EPF Account 2, MOT stamp duty, monthly instalment, and exit plan onto one clean page.',
      roadmapDescSolo:
        'Before you pay a single booking fee, I map your DSR, EPF Account 2, MOT stamp duty, monthly instalment, and exit plan onto one clean page.',
      milestones: ['Year 0 · DSR & Entry', 'Year 3–5 · Upgrade / Refinance', 'Year 7–10 · Rental Asset'],
      getMyPlan: 'Get my roadmap on WhatsApp',
      services: [
        {
          title: 'Buy & Own Stay',
          desc: 'Shortlists built on numbers across KL & PJ—comparing freehold vs leasehold, PSF value, and transit proximity.',
          cta: 'Start my search',
          href: '/new-launches/',
        },
        {
          title: 'Sell Higher & Faster',
          desc: 'Short-form video tours, targeted Meta/TikTok ads, buyer DSR pre-screening, and transparent negotiation.',
          cta: 'Plan my sale',
          href: '/selling/',
        },
        {
          title: 'KL & PJ Investment',
          desc: 'Net rental yield stress-testing after maintenance fees, cukai pintu, vacancy, and loan instalments.',
          cta: 'Explore KL & PJ hubs',
          href: '/kl/',
        },
        {
          title: 'Loan & Entry Cost Maths',
          desc: 'Check your exact DSR, 90%/70% LTV eligibility, MOT stamp duty, legal fees, and RPGT in seconds.',
          cta: 'Run my numbers',
          href: '/tools/',
        },
      ],
      focusEyebrow: 'TOP FOCUS LOCATIONS',
      focusTitle: 'Deep local data in Kuala Lumpur & Petaling Jaya',
      focusDesc:
        'Every bank valuation, transacted PSF table, and rental yield check we maintain concentrates on Kuala Lumpur and Petaling Jaya.',
      exploreArea: 'Read area guide & PSF table',
      viewLaunches: 'Filter new launches',
      exploreEyebrow: 'EXPLORE',
      exploreTitle: 'Everything you need, one tap away',
      faqEyebrow: 'FREQUENTLY ASKED QUESTIONS',
      faqTitle: 'Plain-English answers on Malaysia property rules',
      joinEyebrow: 'FOR REAL ESTATE NEGOTIATORS',
      joinTitle: 'Want to build a modern, AI-powered real estate career in KL & PJ?',
      joinDesc:
        'We equip our negotiators with AI marketing templates, Meta/TikTok lead systems, weekly KL/PJ project clinics, and step-by-step NCC / REN onboarding.',
      joinCta: 'Explore joining our team',
    },
    footer: {
      quickTools: 'Calculators & Guides',
      areas: 'KL & PJ Areas',
      compliancePrefix: 'Registered Estate Agency',
      pdpaNote:
        'PDPA 2010 Notice: Information shared via WhatsApp or inquiry forms is used solely to prepare your requested property consultation or valuation.',
      rights: 'All rights reserved.',
    },
  },
  zh: {
    nav: {
      kl: '吉隆坡',
      pj: '八打灵',
      launches: '新盘目录',
      listings: '精选房源',
      tools: '计算器',
      valuation: '免费估价',
      selling: '委托卖房',
      results: '成交实绩',
      about: '关于我们',
      contact: '联系咨询',
      join: '加入团队',
    },
    cta: {
      bookChat: '获取免费 1 页房产规划',
      tryCalculators: '免费试算 DSR 与印花税',
      whatsappUs: 'WhatsApp 咨询',
      waHeroMsg: '你好，我想预约 30 分钟免费的吉隆坡/八打灵房产规划咨询。',
      waFloatingMsg: '你好，我在你的网站看到吉隆坡/八打灵房产资讯，想进一步了解。',
      waValuationMsg: '你好，我想为我在吉隆坡/八打灵的房产申请免费估价。',
    },
    home: {
      toursTitle: '最新吉隆坡与八打灵看房短视频',
      toursSub: '点击观看 Instagram、TikTok、小红书或 YouTube 实拍带看与数据拆解',
      followMore: '关注 Instagram',
      whatWeDoEyebrow: '核心服务',
      whatWeDoEyebrowSolo: '个人专长服务',
      whatWeDoTitle: '一份清晰规划，陪您走稳每一步房产决策',
      roadmapTitle: '您的 5 至 10 年吉隆坡与八打灵房产蓝图',
      roadmapDesc:
        '在您支付任何定金前，我们先在一页纸上为您算清 DSR 偿债率、EPF 第二户头、MOT 印花税、月供与未来退出策略。',
      roadmapDescSolo:
        '在您支付任何定金前，我先在一页纸上为您算清 DSR 偿债率、EPF 第二户头、MOT 印花税、月供与未来退出策略。',
      milestones: ['第 0 年 · DSR 与入场', '第 3–5 年 · 换屋或再融资', '第 7–10 年 · 收租资产'],
      getMyPlan: 'WhatsApp 获取我的规划',
      services: [
        {
          title: '自住买房与换屋',
          desc: '以真实数据筛选吉隆坡与八打灵好盘——对比永久/租赁地契、方尺单价与捷运距离。',
          cta: '浏览精选新盘',
          href: '/new-launches/',
        },
        {
          title: '高效高价卖房',
          desc: '竖屏短视频带看、Meta/TikTok/小红书精准投放、买家贷款预审与专业议价。',
          cta: '规划我的售房',
          href: '/selling/',
        },
        {
          title: '吉隆坡与八打灵投资',
          desc: '扣除管理费、门牌税、空置期与月供后的真实净租金回报压力测试。',
          cta: '查看 KL / PJ 区域指南',
          href: '/kl/',
        },
        {
          title: '贷款与入场费用试算',
          desc: '几秒钟算出 DSR、90%/70% 贷款成数、MOT 印花税、律师费与 RPGT 盈利税。',
          cta: '立即开始试算',
          href: '/tools/',
        },
      ],
      focusEyebrow: '核心深耕区域',
      focusTitle: '专注吉隆坡（KL）与八打灵再也（PJ）真实行情数据',
      focusDesc:
        '我们持续追踪吉隆坡与八打灵再也的银行估价、近期成交方尺价与真实租金回报，帮您做更有把握的决定。',
      exploreArea: '阅读区域指南与单价表',
      viewLaunches: '筛选该区新盘',
      exploreEyebrow: '快速导航',
      exploreTitle: '您需要的工具与资讯，一键直达',
      faqEyebrow: '常见问题解答',
      faqTitle: '一分钟读懂马来西亚买房卖房核心规则',
      joinEyebrow: '房产经纪招募',
      joinTitle: '想在吉隆坡与八打灵打造 AI 赋能的现代化房产事业？',
      joinDesc:
        '我们为团队伙伴提供 AI 内容与网站模板、精准客资系统、每周 KL/PJ 实战培训，以及 NCC / REN 考证全流程指导。',
      joinCta: '了解加入团队',
    },
    footer: {
      quickTools: '实用计算器与指南',
      areas: '吉隆坡与八打灵热点',
      compliancePrefix: '官方注册地产机构',
      pdpaNote:
        'PDPA 2010 个人资料保护声明：您通过 WhatsApp 或表格提交的资料仅用于为您准备房产咨询或估价报告。',
      rights: '版权所有。',
    },
  },
} as const;

export function t(lang: Lang) {
  return uiText[lang];
}
