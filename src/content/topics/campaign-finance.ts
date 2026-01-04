import { Topic } from '@/types/content';

export const campaignFinance: Topic = {
  slug: 'campaign-finance',
  title: 'Campaign Finance Reform',
  description:
    'Reducing the influence of money in politics to ensure elected officials represent people, not special interests.',
  category: 'governance',
  order: 2,
  relatedTopics: ['electoral-reform'],
  content: {
    summary:
      'The outsized role of money in politics undermines democratic representation. Public financing of elections, transparency requirements, and overturning Citizens United can help restore government by and for the people.',
    problem:
      'Unlimited campaign spending by wealthy donors and corporations drowns out the voices of ordinary citizens. Politicians spend more time fundraising than legislating, and policy decisions often favor major donors over constituents. Dark money groups obscure the true sources of political influence.',
    solution:
      'Implement public financing of elections, require full disclosure of all political spending, establish matching funds for small-dollar donations, and work to overturn court decisions that equate money with speech.',
    sections: [
      {
        id: 'public-financing',
        title: 'Public Financing of Elections',
        content:
          'Public financing systems provide candidates with public funds to run their campaigns, reducing dependence on wealthy donors. Small-donor matching programs multiply the impact of grassroots contributions, making it viable for candidates to rely on broad-based support rather than big checks from special interests.',
      },
      {
        id: 'transparency',
        title: 'Full Disclosure and Transparency',
        content:
          'Voters deserve to know who is trying to influence their votes. Requiring real-time disclosure of all political contributions and spending, including by outside groups, allows citizens to evaluate messages in context. Ending anonymous "dark money" spending restores accountability to political advertising.',
      },
      {
        id: 'citizens-united',
        title: 'Addressing Citizens United',
        content:
          'The Supreme Court\'s Citizens United decision opened the floodgates to unlimited corporate and union spending in elections. A constitutional amendment clarifying that money is not speech and corporations are not people would restore the ability to regulate campaign finance and reduce the corrupting influence of big money.',
      },
      {
        id: 'lobbying-reform',
        title: 'Lobbying Reform',
        content:
          'Strengthening rules around lobbying, including longer cooling-off periods before officials can become lobbyists, stricter gift bans, and enhanced disclosure requirements, can reduce the revolving door between government and special interests.',
      },
    ],
    callToAction: {
      title: 'Get Involved',
      description: 'Support campaign finance reform efforts.',
      actions: [
        {
          label: 'Support reform organizations',
          url: 'https://www.commoncause.org',
          type: 'link',
        },
        {
          label: 'Write to your representatives',
          type: 'internal',
        },
      ],
    },
  },
};
