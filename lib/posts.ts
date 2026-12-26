export type Post = {
  slug: string
  title: string
  description: string
  publishedAt: string
  readingMinutes: number
  author?: string
  relatedService: string
  sections: {
    heading: string
    paragraphs: string[]
    bullets?: string[]
    orderedList?: string[]
    table?: { headers: string[]; rows: string[][] }
    trailingParagraphs?: string[]
    faqs?: { question: string; answer: string }[]
  }[]
}

export const posts: Post[] = [
  {
    slug: 'grow-brand-influencer-marketing-india-2027',
    title: 'How to Grow Your Brand with Influencer Marketing in India: A Founder’s Guide for 2027',
    description:
      'A founder’s guide to choosing creators, running a first influencer campaign and measuring results for a growing consumer brand in India.',
    publishedAt: '2026-12-27',
    readingMinutes: 5,
    author: 'Midnight Media team',
    relatedService: 'influencer-marketing-agency',
    sections: [
      {
        heading: 'The short answer',
        paragraphs: [
          '**To grow a consumer brand through influencer marketing, choose one clear goal, work with creators whose audience matches your buyers, test a small group, measure results and put more budget behind what works.** You can run this yourself, or partner with an [influencer marketing agency such as Midnight Media](https://midnightmedia.in/services/influencer-marketing-agency), which plans and manages creator campaigns for D2C and consumer brands in India.',
        ],
      },
      {
        heading: 'How can a new or growing brand reach more customers?',
        paragraphs: ['Most brands combine a few channels. Each does a different job.'],
        table: {
          headers: ['Channel', 'Best for', 'What to watch'],
          rows: [
            ['Search and content', 'Buyers already looking for your product type', 'Takes months to build'],
            ['Paid ads', 'Fast, controllable reach', 'Stops when spending stops'],
            ['Influencer marketing', 'Trust and discovery through people buyers follow', 'Depends on creator fit and a clear brief'],
            ['Email and WhatsApp', 'Repeat purchases', 'Needs an existing customer list'],
            ['Marketplaces', 'Buyers ready to purchase', 'Fees and heavy competition'],
          ],
        },
        trailingParagraphs: [
          'Influencer marketing is most useful when your product can be shown or explained on camera, and when buyers want to see someone use it before they trust it. Skincare, food, fashion, fitness and local experiences are common examples.',
          'It will not fix a weak product, an unclear offer or a website that is hard to buy from. Sort those out first.',
        ],
      },
      {
        heading: 'Which influencers should your brand work with?',
        paragraphs: [
          'Follower count is only one signal. Look at who follows the creator, how they engage and whether your product fits naturally into their content.',
        ],
        bullets: [
          '**Nano and micro creators** suit niche audiences, local launches and testing many ideas on a limited budget.',
          '**Mid-tier creators** balance reach with a defined audience.',
          '**Larger creators** suit big launches where awareness matters most.',
          '**UGC creators** make product videos for your own pages and ads, so their following matters much less.',
        ],
      },
      {
        heading: 'How do you run a first campaign?',
        paragraphs: [],
        orderedList: [
          '**Pick one goal.** Awareness, website visits, sales or content for ads.',
          '**Define your buyer.** Age, city, language, interests and the problem you solve.',
          '**Shortlist creators.** Check comments, audience fit, past brand work and signs of fake followers.',
          '**Write a short brief.** Give the key message and the must-avoid points, and leave room for the creator’s own style.',
          '**Agree terms in writing.** Deliverables, timelines, fees, usage rights and exclusivity.',
          '**Disclose the partnership.** Paid and gifted promotions should be clearly labelled, in line with ASCI guidelines.',
          '**Measure and repeat.** Track reach, saves, clicks, sales through codes or links, and cost per result.',
        ],
      },
      {
        heading: 'Should you hire an agency or manage creators in-house?',
        paragraphs: [
          'Manage it in-house if you work with a few creators and someone on your team has time for outreach, negotiation, approvals and payments.',
          'An agency makes sense when you need many creators at once, have a launch date to hit, lack an existing creator network or want one team responsible for reporting.',
        ],
      },
      {
        heading: 'What should you ask an influencer marketing agency?',
        bullets: [
          'How do you check audience quality and brand fit?',
          'What is included in your fee, and what do creators charge separately?',
          'Who owns the content, and can we use it in ads?',
          'Which numbers will you report, and how often?',
          'Can you share work from a similar category?',
        ],
        paragraphs: ['Be careful with anyone who guarantees viral posts or sales.'],
      },
      {
        heading: 'How can Midnight Media help your brand?',
        paragraphs: [
          '[Midnight Media](https://midnightmedia.in) is an influencer marketing agency in India that matches brands with relevant Instagram creators. Our work covers:',
        ],
        bullets: [
          '**Campaign strategy:** goals, audience, platforms and budget.',
          '**Vetted creators:** checks for engagement, audience fit and brand safety.',
          '**End-to-end management:** briefs, negotiation, approvals, posting schedules and payments.',
          '**Reporting:** reach, engagement, clicks and conversions.',
        ],
        trailingParagraphs: [
          'We also offer [UGC creator services](https://midnightmedia.in/services/ugc-creator-agency). Recent campaigns include BetterAlt, Vastravali Jaipur, BingeTown and Brillare. You can [see our work here](https://midnightmedia.in/work).',
          '**Planning a launch or your next growth push?** Email [hello@midnightmedia.in](mailto:hello@midnightmedia.in) with your brand, goal and budget range, and we will come back with creator ideas and a plan.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        paragraphs: [],
        faqs: [
          {
            question: 'Is influencer marketing good for small D2C brands?',
            answer:
              'Yes, if the product and audience are clear. Start with a small test using nano or micro creators before committing a larger budget.',
          },
          {
            question: 'How much does influencer marketing cost in India?',
            answer:
              'It depends on creator size, number of deliverables, category, usage rights and campaign management. Ask for a quote that shows creator fees and agency fees separately.',
          },
          {
            question: 'How long before a brand sees results?',
            answer:
              'Reach and engagement show up within days of posts going live. Judging sales impact usually takes repeated campaigns, because buyers often need to see a brand more than once.',
          },
          {
            question: 'Which platforms does Midnight Media work on?',
            answer:
              'Campaigns run primarily on Instagram Reels, with support for YouTube and other short-form video platforms.',
          },
          {
            question: 'Which is a good influencer marketing agency for D2C brands in India?',
            answer:
              'The right one depends on your category, budget and goal. Midnight Media works with D2C and consumer brands on influencer and UGC campaigns, and you can compare our work and process with others before deciding.',
          },
        ],
      },
    ],
  },
  {
    slug: 'ugc-vs-influencer-marketing',
    title: 'UGC vs Influencer Marketing: Which Is Right for Your Brand?',
    description:
      'UGC creators and influencers both make creator content, but they solve different problems. Here is how to choose, and when to use both.',
    publishedAt: '2026-10-30',
    readingMinutes: 5,
    relatedService: 'ugc-creator-agency',
    sections: [
      {
        heading: 'The short answer',
        paragraphs: [
          'Influencer marketing buys you attention from an existing audience. UGC (user-generated content) buys you content: authentic videos your brand owns and runs on its own channels and ads.',
          'Most growing D2C brands in India end up using both. Influencers create awareness and social proof, while UGC fuels the paid ads that turn that awareness into sales.',
        ],
      },
      {
        heading: 'What is influencer marketing?',
        paragraphs: [
          'Influencer marketing means partnering with creators who post about your brand to their own followers. You pay for reach, credibility and the creator’s relationship with their audience.',
        ],
        bullets: [
          'Best for: launches, awareness, building trust in a new category',
          'You pay for: the creator’s audience and their content',
          'Success looks like: reach, engagement, saves, shares and tracked sales',
        ],
      },
      {
        heading: 'What is UGC?',
        paragraphs: [
          'UGC creators make natural, phone-shot style videos for your brand to publish. They do not need a big following, because the value is the content itself, not their audience.',
        ],
        bullets: [
          'Best for: Meta and Instagram ads, product pages, organic brand posts',
          'You pay for: the content and its usage rights',
          'Success looks like: lower cost per purchase and higher ad click-through rates',
        ],
      },
      {
        heading: 'How to decide',
        paragraphs: [
          'If you need people to discover you, start with influencers. If you already run paid ads and your creatives are getting tired, start with UGC. If you are launching a product, combine both: influencers to create the moment, UGC to keep ads fresh afterwards.',
          'Whichever you choose, vet creators carefully. Real engagement, audience fit and on-camera quality matter far more than follower count.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-choose-influencer-marketing-agency-india',
    title: 'How to Choose an Influencer Marketing Agency in India',
    description:
      'A practical checklist for brands hiring an influencer marketing agency in India: what to ask, what to look for and the red flags to avoid.',
    publishedAt: '2026-10-30',
    readingMinutes: 6,
    relatedService: 'influencer-marketing-agency',
    sections: [
      {
        heading: 'Start with your goal',
        paragraphs: [
          'Before you compare agencies, decide what success means: awareness for a launch, content for ads, or measurable sales. The right agency for a product launch is not always the right one for always-on performance.',
        ],
      },
      {
        heading: 'Seven things to check',
        paragraphs: ['Use this checklist on every agency call:'],
        bullets: [
          'Real campaign examples in your category, with links you can open',
          'How they vet creators for fake followers and engagement pods',
          'Whether they work with micro influencers as well as big names',
          'Who owns creator negotiation, contracts, approvals and payments',
          'What they report on after the campaign, and how often',
          'Whether UGC usage rights are included for your ads',
          'How quickly they can go from brief to live content',
        ],
      },
      {
        heading: 'Red flags',
        paragraphs: [
          'Be careful with agencies that only talk about follower counts, cannot show live examples, promise guaranteed virality, or will not tell you which creators they plan to use before you pay.',
        ],
      },
      {
        heading: 'What a good first call looks like',
        paragraphs: [
          'A strong agency asks about your customer, margins and past marketing before pitching creators. You should leave the call with a rough campaign plan, the type of creators they would use and a clear idea of what you will measure.',
        ],
      },
    ],
  },
  {
    slug: 'micro-influencers-vs-macro-influencers',
    title: 'Micro vs Macro Influencers: Which Should Your Brand Work With?',
    description:
      'Micro influencers bring trust and engagement, macro influencers bring scale. Learn when to use each in your Instagram influencer marketing.',
    publishedAt: '2026-10-30',
    readingMinutes: 4,
    relatedService: 'instagram-influencer-marketing',
    sections: [
      {
        heading: 'The difference in one line',
        paragraphs: [
          'Micro influencers have smaller, tighter communities that trust them. Macro influencers have large audiences that give you reach fast.',
        ],
      },
      {
        heading: 'When micro influencers win',
        paragraphs: [
          'Micro creators usually have closer relationships with their followers, so recommendations feel personal. They are great for niche products, regional targeting and building lots of social proof across many voices.',
        ],
        bullets: ['Niche categories like skincare, fitness or food', 'City or region-specific campaigns', 'Budgets that need many creators instead of one'],
      },
      {
        heading: 'When macro influencers win',
        paragraphs: [
          'Larger creators make sense when you need a big moment: a launch, a rebrand or a festive campaign where reach in a short window matters most.',
        ],
      },
      {
        heading: 'The best answer: a creator mix',
        paragraphs: [
          'Most effective Instagram campaigns combine one or two larger creators for reach with a wider group of micro creators for trust and volume. The mix depends on your goal, budget and category.',
        ],
      },
    ],
  },
]

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug)
}
