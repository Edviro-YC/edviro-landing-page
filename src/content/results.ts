import type { ContentPage } from './types'

const pages: ContentPage[] = [
  {
    path: '/results',
    title: 'School Facility Energy Savings Results',
    description:
      'Read how school facilities teams used Edviro to detect gas overbilling, catch a solar outage and flag HVAC waste. See how Edviro verifies energy savings.',
    hero: {
      crumbs: [],
      label: 'Customer results',
      title: 'What school facilities teams found with Edviro',
      lede: 'See how school facilities teams uncovered utility billing discrepancies, caught a solar outage and flagged HVAC schedules set to run during break.',
      secondary: ['How we measure savings', '/results/methodology'],
    },
    sections: [
      {
        type: 'cards',
        id: 'customer-stories',
        title: 'Customer stories',
        cards: [
          {
            title: '$400,000 in gas overbilling detected at one high school',
            text: 'Edviro flagged the discrepancy against the school’s weather-adjusted baseline.',
          },
          {
            title: 'A solar outage caught and about $10,000 in demand charges avoided',
            text: 'A school’s solar array stopped producing without triggering an alert. Edviro spotted the outage.',
          },
          {
            title: 'HVAC scheduled to run through Thanksgiving break',
            text: 'At one school, nine zones were scheduled to run until 9 PM through the break, holding 66 to 71°F. Edviro flagged it and drafted a work order for the maintenance team.',
          },
          {
            title: 'One afternoon set a $60,000 demand charge',
            text: 'During a September heat wave, one high school peaked at 710 kW against its usual 320 to 500 kW. That single peak set the charge, which exceeded the $24,000 its solar had offset.',
          },
        ],
      },
      {
        type: 'faq',
        title: 'Common questions',
        items: [
          [
            'How are Edviro’s savings verified?',
            'We measure each fix and project against a baseline adjusted for weather and schedule, then re-check over 90 days to see that the saving held. The M&V methodology page explains the method.',
          ],
        ],
      },
      {
        type: 'cards',
        title: 'Related pages',
        cards: [
          {
            title: 'M&V methodology',
            text: 'The method written out, so a board, auditor or lender can check it.',
            href: '/results/methodology',
          },
          {
            title: 'Measurement and verification',
            text: 'How each fix and project is checked on the meter.',
            href: '/measurement-and-verification',
          },
        ],
      },
    ],
  },
  {
    path: '/results/methodology',
    title: 'How We Verify Building Energy Savings',
    description:
      'See how Edviro verifies building energy savings using site baselines, measured use and follow-up checks. Understand what counts and how results are reviewed.',
    hero: {
      crumbs: [['Results', '/results']],
      label: 'M&V methodology',
      title: 'How Edviro measures savings',
      lede: 'This is the method behind every savings number we report: what the baseline is, what we measure, when a saving is counted and when it is thrown out. It is written out so your board, auditor or lender can check it.',
      secondary: ['See the method', '#method'],
    },
    sections: [
      {
        type: 'answer',
        question: 'What is measurement and verification (M&V)?',
        answer:
          'M&V is how you find out whether a change actually saved energy. You build a baseline, which is a prediction of what the building would have used with no change. You measure what it did use. The saving is the difference. Edviro runs this check continuously on every fix and project, against a baseline adjusted for weather and schedule.',
      },
      {
        type: 'chips',
        id: 'method',
        title: 'What goes into the baseline',
        intro:
          'The baseline is a model of one building. We fit it to that building’s historical and live meter data, along with weather, schedules, occupancy and tariffs. It answers one question: what would this building have used if nothing had changed?',
        items: ['Meter data', 'Weather', 'Schedules', 'Occupancy', 'Tariffs'],
      },
      {
        type: 'cards',
        title: 'When a saving is counted and when it is thrown out',
        cards: [
          {
            title: 'Checked through 90 days',
            text: 'We re-check each saving through 90 days after the fix. A saving the meter doesn’t confirm isn’t counted.',
          },
          {
            title: 'Reopened if it slips',
            text: 'If the saving slips or the problem comes back, the work reopens with the evidence attached.',
          },
          {
            title: 'Who reviews the report',
            text: 'The facilities director and the business office review each report.',
          },
        ],
      },
      {
        type: 'screen',
        title: 'Sample savings report',
        intro:
          'An example from a district LED retrofit: the first 45 days of school, Aug 11 to Sep 24, 2026, compared with the same weeks of 2025 across 18 electric meters.',
        link: ['Download the example report (PDF)', 'https://edviro.com/reports/edviro-example-mv-report-led-retrofit-2026.pdf'],
        screen: {
          crumb: 'Reports',
          heading: 'LED retrofit · first 45 days',
          count: '18 meters',
          rows: [
            {
              title: 'Electricity −288,991 kWh (−29%)',
              meta: 'Aug 11 to Sep 24, 2026 vs the same weeks of 2025',
              status: 'measured',
            },
            {
              title: 'Cost saved $102,969',
              meta: 'Estimated at baseline billing rates',
              status: 'measured',
            },
            {
              title: 'Carbon −102.2 t CO₂e',
              meta: 'Location-based',
              status: 'measured',
            },
            {
              title: 'IPMVP Option C · whole facility',
              meta: 'Baseline adjusted month by month',
              status: 'measured',
            },
          ],
        },
      },
      {
        type: 'cards',
        title: 'What gets verified in each market',
        cards: [
          {
            title: 'Schools',
            text: 'Measured savings for every site, which the district can show its board. This is where our published results come from.',
            href: '/solutions/schools',
          },
          {
            title: 'Data centers',
            text: 'The cooling model’s predictions are checked against measured pod telemetry before anyone relies on a headroom number.',
            href: '/solutions/data-centers',
          },
          {
            title: 'Manufacturing',
            text: 'Maintenance and schedule fixes are measured against the plant’s own metered baseline, so you can see what each one saved in energy cost.',
          },
          {
            title: 'Healthcare',
            text: 'Schedule fixes in clinics, offices and other support spaces are checked against the baseline. In one example, an AHU schedule fix cuts kWh by 16% over 60 days.',
            href: '/solutions/healthcare',
          },
          {
            title: 'Construction',
            text: 'The baseline is fit during fit-out, so the owner and lender have a measured reference from handover. We have piloted this with a construction company.',
            href: '/solutions/construction',
          },
        ],
      },
      {
        type: 'faq',
        title: 'Common questions',
        items: [
          [
            'How is an energy baseline created?',
            'We fit a model to the building’s historical and live meter data, accounting for weather, schedules, occupancy and tariffs.',
          ],
          [
            'Can an auditor check the numbers?',
            'Yes. Every reported saving ties back to metered data and a documented baseline, and the report shows the method.',
          ],
          [
            'How does Edviro know its fixes actually saved energy?',
            'It checks meter data and the bill against the baseline. If the change didn’t deliver, Edviro flags it.',
          ],
          [
            'Does verification apply to work orders?',
            'Yes. When a work order comes from a detected problem, the data has to show the condition stopped before it stays closed. Otherwise it reopens.',
          ],
        ],
      },
    ],
  },
]

export default pages
