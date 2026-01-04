import { Topic } from '@/types/content';

export const climateAction: Topic = {
  slug: 'climate-action',
  title: 'Climate Action',
  description:
    'Urgent, comprehensive action to address climate change and transition to a sustainable, clean energy economy.',
  category: 'environment',
  order: 1,
  content: {
    summary:
      'Climate change poses an existential threat requiring immediate, transformative action. Transitioning to renewable energy, investing in green infrastructure, and ensuring a just transition for workers can address the crisis while creating economic opportunity.',
    problem:
      'Rising global temperatures are causing more extreme weather, rising sea levels, ecosystem collapse, and threats to food and water security. Continued reliance on fossil fuels accelerates these dangers. Delay only makes the eventual transition more costly and disruptive.',
    solution:
      'Rapidly phase out fossil fuels while scaling up renewable energy. Invest in energy efficiency, sustainable transportation, and resilient infrastructure. Ensure workers and communities dependent on fossil fuel industries receive support for the transition. Put a price on carbon to reflect its true costs.',
    sections: [
      {
        id: 'renewable-transition',
        title: 'Transition to Renewable Energy',
        content:
          'Solar, wind, and other renewable sources are now cost-competitive with fossil fuels. Accelerating deployment through investments, tax incentives, and streamlined permitting can rapidly decarbonize our electricity grid. Battery storage and grid modernization ensure reliability as we transition.',
      },
      {
        id: 'transportation',
        title: 'Clean Transportation',
        content:
          'Transportation is a major source of emissions. Electric vehicles, expanded public transit, bike infrastructure, and smart urban planning can dramatically reduce transportation emissions while improving quality of life. Investing in charging infrastructure and EV incentives accelerates adoption.',
      },
      {
        id: 'carbon-pricing',
        title: 'Carbon Pricing',
        content:
          'Putting a price on carbon emissions—whether through a carbon tax or cap-and-trade system—creates market incentives to reduce pollution. Revenue can be returned to citizens as dividends or invested in clean energy and communities most impacted by climate change.',
      },
      {
        id: 'just-transition',
        title: 'Just Transition',
        content:
          'Workers and communities that have powered our economy with fossil fuels must not be left behind. Job training, economic development investments, and social support for affected regions ensure the clean energy transition is fair and builds broad political support.',
      },
      {
        id: 'adaptation',
        title: 'Climate Adaptation and Resilience',
        content:
          'Some climate impacts are already unavoidable. Investing in resilient infrastructure, protecting coastlines, improving water management, and supporting climate-impacted communities helps us adapt to changes already underway while we work to prevent further warming.',
      },
    ],
    callToAction: {
      title: 'Join the Movement',
      description: 'Take action on climate change.',
      actions: [
        {
          label: 'Find climate organizations',
          url: 'https://www.sierraclub.org',
          type: 'link',
        },
        {
          label: 'Calculate your carbon footprint',
          type: 'link',
          url: 'https://www.carbonfootprint.com',
        },
      ],
    },
  },
};
