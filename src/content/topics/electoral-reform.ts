import { Topic } from '@/types/content';

export const electoralReform: Topic = {
  slug: 'electoral-reform',
  title: 'Electoral Reform',
  description:
    'Modernizing our voting systems to better represent the will of the people and increase democratic participation.',
  category: 'governance',
  order: 1,
  relatedTopics: ['campaign-finance'],
  content: {
    summary:
      'Our current electoral systems often fail to accurately represent voter preferences. Reforms like ranked-choice voting, proportional representation, and automatic voter registration can create a more responsive democracy.',
    problem:
      'Winner-take-all voting systems lead to two-party dominance, voter disenfranchisement, and representatives who may not reflect the true preferences of their constituents. Low voter turnout and barriers to participation further undermine democratic legitimacy.',
    solution:
      'Implement ranked-choice voting to eliminate the spoiler effect, adopt proportional representation for legislative bodies, establish automatic voter registration, make Election Day a national holiday, and ensure accessible voting for all citizens.',
    sections: [
      {
        id: 'ranked-choice',
        title: 'Ranked-Choice Voting',
        content:
          'Ranked-choice voting (RCV) allows voters to rank candidates in order of preference. If no candidate receives a majority, the lowest-performing candidate is eliminated and their votes are redistributed to voters\' next choices. This continues until a candidate achieves a majority. RCV eliminates the "spoiler effect," encourages more civil campaigns, and ensures winners have broader support.',
      },
      {
        id: 'proportional-representation',
        title: 'Proportional Representation',
        content:
          'Proportional representation ensures that legislative bodies reflect the overall vote share of each party or group. Unlike winner-take-all systems where 51% of votes can mean 100% of power, proportional systems give minority viewpoints representation proportional to their support. This leads to more diverse representation and coalition-building.',
      },
      {
        id: 'voter-access',
        title: 'Expanding Voter Access',
        content:
          'Automatic voter registration, same-day registration, early voting, vote-by-mail options, and making Election Day a national holiday all reduce barriers to participation. When voting is easier, more citizens participate, and our democracy becomes more representative of the people.',
      },
      {
        id: 'gerrymandering',
        title: 'Ending Gerrymandering',
        content:
          'Independent redistricting commissions can draw fair electoral maps based on objective criteria rather than partisan advantage. When politicians choose their voters instead of voters choosing their representatives, democracy suffers. Fair maps ensure competitive elections and accountability.',
      },
    ],
    callToAction: {
      title: 'Take Action',
      description: 'Join the movement for electoral reform in your community.',
      actions: [
        {
          label: 'Learn about RCV in your state',
          url: 'https://www.fairvote.org',
          type: 'link',
        },
        {
          label: 'Contact your representatives',
          type: 'internal',
        },
      ],
    },
  },
};
