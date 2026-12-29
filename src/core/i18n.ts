// gpt symbols to replace
// — '
import {appConf} from '@/core/conf'
import {AppStatus} from '@/shared/appStatus/useAppStatus'

const appName = 'NexusPortal'

export const formatLargeNumber = (n?: number, options?: Intl.NumberFormatOptions): string => {
  return n !== undefined && n !== null && !isNaN(n) ? n.toLocaleString('en-EN', options) : '-'
}

export const formatPrice = (n: number) => {
  return '$' + formatLargeNumber(n)
}

export type Message = typeof m

export const m = {
  // desc: 'The next generation of data collection & management software.',
  title: appName,
  heroTitle1: 'From scattered data<br/>To a single, <b>clear picture</b>',
  bookDemo: 'Book a demo',
  // heroTitleSub: 'Your team shouldn't spend hours cleaning messy data,',
  // heroTitleSub2: 'and with our Information Management app, they won't.',
  // heroTitleSub: 'With frequent survey updates and staff turnover, data quickly becomes inconsistent and unprotected.',
  // heroTitleSub2: 'NexusPortal structures your data - so reports stay clean and always ready.',
  heroTitleSub:
    'Information management platform helping humanitarian teams <b>organize and protect data</b> without messy, time-consuming work.',
  //heroProof: `Built in the <b>Danish Refugee Council's Ukraine</b> mission to bring order to 200+ Kobo forms.`,
  heroTitleSubRaw:
    'Information management platform helping humanitarian teams organize and protect data without messy, time-consuming work.',
  home_: {
    metaTitle: `${appName}: humanitarian data management for KoboToolbox teams`,
    metaDescription:
      'Combine your KoboToolbox forms, control who sees what and build live dashboards. Information management platform for humanitarian teams. Free to start.',
  },
  key1: 'Collect & Import',
  key2: 'Transform & Report',
  key3: 'Visualize & Analyze',
  ctaSignUp: 'Sign-up for Free',
  cta: 'Explore a demo',
  ctaShort: 'Explore',
  logoAlt: appName + ' logo',
  legalNotice: 'Legal Notice',
  privacyPolicy: 'Privacy Policy',
  termOfService: 'Terms of Service',
  header_: {
    openEditor: 'Try the open XLSForm editor',
    features: 'Features',
    actionsDesc: 'Turn all your forms into one clean table, then into the report you send.',
    repeatGroupsDesc: 'See everything inside a begin_repeat as rows, as columns or in its own table.',
  },
  footer_: {
    product: 'Product',
    help: 'Help',
    legal: 'Legal',
  },
  blog: 'Blog',
  blog_: {
    metaTitle: `Resources: guides on KoboToolbox, XLSForm and data management | ${appName}`,
    description: 'Guides and articles on data collection and information management for humanitarian teams.',
    filterByTopic: 'Filter by topic',
    allTopics: 'All',
  },
  docs: 'Docs',
  docs_: {
    title: 'Documentation',
    metaTitle: `Documentation: guides to forms, data, dashboards and access | ${appName}`,
    description:
      'Learn how to use NexusPortal: connect KoboToolbox, build forms, manage submissions, create dashboards and control access.',
    startHere: 'New to NexusPortal?',
    search: 'Search the docs',
    noResult: 'No page matches your search.',
    menu: 'All pages',
    onThisPage: 'On this page',
    previous: 'Previous',
    next: 'Next',
    help: `Can't find what you need?`,
    helpLink: 'Contact us',
    draft: 'Draft',
    draftNotice: 'Draft: this page is only visible on your computer. It is not published with the site.',
    toConfirm: 'To confirm',
    toConfirmNotice: 'Only visible on your computer.',
  },
  xlsFormEditor: 'XLSForm Editor',
  xlsFormEditor_: {
    metaTitle: `Free XLSForm editor for KoboToolbox and ODK | ${appName}`,
    metaDescription:
      'Edit, check and preview your XLSForm online. Finds errors as you work, suggests question names in formulas, and downloads an .xlsx file. Free, no account.',
    title: 'Free XLSForm editor',
    subTitle: 'Write, check and preview your KoboToolbox and ODK forms in your browser.',
    open: 'Open the editor',
    openHint: 'Standalone web app. Free, no account needed.',
    coverAlt: 'The XLSForm editor: the questions in a table on the left, the form as people will see it on the right',
    features: [
      {
        title: 'Find errors before you upload',
        desc: `In Excel, you only discover a typo when KoboToolbox or ODK refuses the file. Here, the form is checked after each change, and a message names what is wrong. The check uses pyxform, the converter that KoboToolbox and ODK use.`,
        image: {
          src: '/docs/preview-error.webp',
          alt: 'The editor explains that a condition uses a question that no longer exists',
          width: 875,
          height: 422,
        },
      },
      {
        title: 'Write formulas without looking up names',
        desc: `Type \${ in a condition or a calculation, and the editor suggests the questions of your form, with their type and label. No more scrolling to find out how a question was spelled.`,
        image: {
          src: '/docs/formula-autocomplete.webp',
          alt: 'The editor suggests household and household_size while a condition is being written',
          width: 770,
          height: 400,
        },
      },
      {
        title: 'Manage languages and answer lists',
        desc: `Add a language, and each text gets its own column next to the original. Choose question types and answer lists from a menu instead of typing them, and switch language in the preview to check the result.`,
        image: {
          src: '/docs/choices.webp',
          alt: 'The answers of a form in English and French, grouped by list',
          width: 820,
          height: 707,
        },
      },
    ],
    steps: {
      title: 'How the standalone editor works',
      list: [
        'Upload your .xlsx file, or start with a blank form.',
        'Edit the questions and answers in a table, as in a spreadsheet.',
        'Fill in the form in the preview to test your conditions.',
        'Download the .xlsx file and upload it to KoboToolbox, ODK or NexusPortal.',
      ],
    },
    guide: 'New to XLSForm?',
    guideLink: 'Read the step-by-step guide, with an example file',
    questionsTitle: 'Good to know',
    questions: [
      {
        question: 'Does it work with my KoboToolbox or ODK forms?',
        answer: `Yes. Download your form as an XLSForm (.xlsx), open it in the editor, then upload the new file. The standalone editor doesn't connect to your KoboToolbox or ODK account.`,
      },
      {
        question: 'Where does the standalone editor save my forms?',
        answer: `In your browser, on your computer. They don't follow you to another computer, and clearing your browser data deletes them, so download the forms you want to keep. To check a form or create the Excel file, the editor sends the form to our server, which doesn't store it.`,
      },
      {
        question: 'Can I edit the settings sheet?',
        answer: `Not yet. The editor shows the survey and choices sheets. It keeps the settings of the file you upload, such as its title and version, and you can change them in Excel.`,
      },
    ],
    versions: {
      title: 'Two ways to use the editor',
      desc: `The table, the checks and the preview are the same. What changes is what you can do with the form afterwards.`,
      standalone: {
        title: 'Standalone editor',
        desc: 'A web app that only edits forms. This is the one that the button on this page opens.',
        list: [
          'Free and open to everyone, without an account',
          'Forms saved in your browser, on this computer only',
          'You download the .xlsx file and use it in KoboToolbox, ODK or NexusPortal',
        ],
      },
      integrated: {
        title: `Inside ${appName}`,
        desc: `The same editor, built into the ${appName} platform. Your form leads straight to its answers.`,
        list: [
          'Forms saved in your workspace, with their versions',
          'Deploy the form and collect answers, without moving files',
          'Combine the answers of several forms and build live dashboards',
        ],
        formLink: `Create a form in ${appName}`,
        koboLink: 'Connect your KoboToolbox forms',
      },
    },
  },
  perMonth: ' / month',
  status: 'Status',
  today: 'Today',
  ago: 'days ago',
  uptime: 'uptime',
  status_: {
    title: 'Current Status',
    client: `Interface Web`,
    apiRequests: `API Requests`,
    xlsFormManager: `XLS Form manager`,
    databases: `Database`,
    [AppStatus.ok]: {title: 'Operational', desc: 'All systems operational'},
    [AppStatus.down]: {title: 'Down', desc: 'Service unavailable'},
    [AppStatus.loading]: {title: 'Checking', desc: 'Checking system status...'},
  },

  // highlights: {
  //   centralized: {
  //     title: 'All-in-One Platform',
  //     desc: `From data collection to databases, dashboards, and fine-grained access control - <b>everything in a single place.</b>`,
  //   },
  //   interface: {
  //     title: 'Fast & Intuitive',
  //     desc: `No steep learning curve, no heavy setup costs. <b>Start in minutes</b>, without training.`,
  //   },
  //   organization: {
  //     title: `Built for Organizations`,
  //     desc: `Invite colleagues and ensure resilient access rules <b>automatically up-to-date<b> with your organization.`,
  //   },
  //   moreToCome: {
  //     title: `This Is Just the Beginning`,
  //     desc: `Email notifications, merged databases, centralized individual tracking, and <b>much more are on the way</b>.`,
  //   },
  // },
  overviewTitle: 'Overview',
  comparisonTitle: 'Where data workflows start to break down',
  problems: {
    question: `What's the problem?`,
    title: `Information management is messy`,
    subTitle1: `Data lives in multiple forms and tools, so teams spend days <b>cleaning and reconciling</b> just to answer simple questions.`,
    subTitle2: `Data gets <b>copied across workflows</b> and quickly diverges, <b>reports stop matching</b>, audits become difficult, and <b>access rights</b> are hard to maintain, creating real <b>data-protection risks</b>.`,
    subTitle3: `As a result, teams waste time <b>fixing data</b> instead of using it. `,
    subTitle__: `
      Teams collect data in many tools, then spend days cleaning, reconciling and rebuilding just to answer simple questions.
      Small changes in a form can break indicators, numbers don't match between reports, and producing donor or cluster reporting becomes a manual, stressful process.
      Accesses are hard to maintain over all the tools, and never up-to-date.
      As a result, teams waste time fixing data instead of using it.
    `,
    // subTitle: `Managing forms, dashboards, and reports across multiple tools is complex, time-consuming, and error-prone. Small changes can break metrics, duplicate work piles up, and it's hard to get a single source of truth.`,
    list: [
      {title: ''},
      {
        title: 'Time-consuming manual tasks',
        desc: `<p>Reporting to donors, updating dashboards, recomputing figures, and providing data access are all done <b>manually</b>.</p>
       <p>These tasks take <b>hours</b>, are <b>error-prone</b>, and even small changes can break everything.</p>`,
      },
      {
        title: `People still see data they shouldn't`,
        desc: `<p>Forms are often shared across teams, but <b>Team A shouldn't see Team B's data</b>, and <b>Person A shouldn't access sensitive info from Person B's cases</b>.</p>
           <p>In practice, <b>access controls are usually impossible</b> to enforce, leading to data leaks or messy copies of subsets, creating <b>chaos</b>.</p>`,
      },
      {title: ''},
      {
        title: 'One dashboard… ten versions',
        desc: `
          <p>Dashboards are often duplicated because <b>data grows</b>, <b>shapes change</b>, or <b>translation</b> is needed.</p>
          <p>Over time, <b>multiple copies diverge</b>, creating <b>inconsistencies</b>.</p>
          <p>Their capacity is limited, they can't handle the full dataset, and <b>synchronisation becomes manual</b>.</p>
        `,
      },
      {title: ''},
      {
        title: 'Outdated permissions',
        desc: `<p>Access controls in existing solutions are <b>rigid</b>.</p>
           <p>Staff turnover or role changes leave accounts <b>outdated</b>, and manual updates are <b>time-consuming, error-prone, and chaotic</b>.</p>`,
      },
      {
        title: 'Numbers never match',
        desc: `<p>When totals are recomputed, the numbers often <b>don't match</b>, and it's unclear why.</p>
           <p>Without proper tracking, we can't tell if it's due to <b>raw data changes</b> or <b>calculation errors</b>, leaving the system vulnerable to <b>mistakes and fraud</b>.</p>`,
      },
      {title: ''},
      {
        title: 'Data scattered everywhere',
        desc: `<p>Many forms get created and quickly evolve overtime.</p>
           <p>Often, a form includes multiple activities, and an activity can be split across several forms.</p>
           <p>Over time, the data becomes <b>chaotic</b>, impossible to maintain, and <b>it becomes impossible to have a clear overview</b>.</p>`,
      },
      {
        title: 'Forms change, metrics break',
        desc: `<p>Dashboards and spreadsheet formulas are fragile.</p>
           <p>When forms change, <b>metrics don't adapt</b>, dashboards break, and reports become <b>unreliable</b>.</p>`,
      },
      {title: ''},
      {
        title: 'Repetitive work for every update',
        desc: `<p>Every new dataset, dashboard refresh, or report requires repeating the same steps: pulling data, recalculating, updating dashboards, and sharing files.</p>
           <p>This <b>wastes time</b>, increases <b>errors</b>, and makes <b>tracking changes difficult</b>.</p>`,
      },
      {title: ''},
      {
        title: 'Duplication across data',
        desc: `<p>Sharing access often means copying data, creating <b>multiple sources of truth</b>.</p>
           <p>Without deduplication, the same person or activity can appear multiple times.</p>
           <p>Over time, data becomes <b>fragmented, inconsistent, and confusing</b> for teams.</p>`,
      },
    ],
  },
  solution: {
    question: 'How can NexusPortal solve it?',
    title: 'Reliable at scale',
    desc: 'NexusPortal replaces fragile workflows like <br/><b>KoboToolbox</b> → <b>Excel</b> → <b>PowerBI</b><br/>with one coherent system so your team can work in one place <b>instead of moving data between tools</b>.',
    saveTime: {
      title: 'Save Time',
      desc: `Data stays aligned, permissions update automatically from your organisation's accounts, calculations run, and dashboards feed <b>real-time data</b> so your team can focus on decisions, not fixes.`,
    },
    saveMoney: {
      title: 'Save Money',
      desc: '<b>Run an entire mission with a single person.</b> Avoid hiring just to clean data errors or handle tasks that should be automated. Keep workflows simple and predictable.',
    },
    saveStress: {
      title: 'Save Stress',
      desc: `No more broken dashboards, duplicate sources, questionable edits, or mystery metrics. Everything is accurate, traceable, and <b>audit-ready</b>.`,
    },
  },
  // comparison2: {
  //   sync: {
  //     icon: SyncProblem,
  //     title: 'It works… until forms change or data grows.',
  //     problem: 'New fields, new form versions, or more data - and things start breaking.',
  //     solution: 'Collection, transformations, and dashboards stay in sync, even as things evolve.',
  //   },
  //   scattered: {
  //     icon: Hub,
  //     title: 'Information is scattered across tools, and nothing fully matches.',
  //     problem: 'Getting a global view takes manual work, and we don't always get the same result twice.',
  //     solution: 'Every figure is traceable, reproducible, and linked to its source and logic.',
  //   },
  //   access: {
  //     icon: ManageAccounts,
  //     title: 'People still see data they shouldn't - or lose access randomly.',
  //     problem: 'People change roles, but permissions don't.',
  //     solution: 'Access is defined per dataset or view and stays aligned over time.',
  //   },
  //   dashboard: {
  //     icon: DashboardCustomize,
  //     title: 'One dashboard becomes many.',
  //     problem:
  //       'Language or layout changes force us to duplicate dashboards and the design quickly becomes inconsistent.',
  //     solution: 'Dashboards follow shared rules, adapt to screens, and support multiple languages.',
  //   },
  // },
  // comparison: {
  //   sync: {
  //     icon: SyncProblem,
  //     title: 'Fragile synchronization',
  //     problem: 'Synchronization of data and dashboards relies on fragile manual processes.',
  //     solution: 'All data, transformations and dashboards live in one system.',
  //   },
  //   traceability: {
  //     icon: AccountTree,
  //     title: 'Lack of traceability',
  //     problem: 'Hard to understand where figures come from and to reproduce calculations.',
  //     solution: 'Every figure is traceable, reproducible, and linked to its source data and logic.',
  //   },
  //   dataScattered: {
  //     icon: Hub,
  //     title: 'Scattered data',
  //     problem: 'Data is spread across sources, preventing a consistent global view.',
  //     solution: 'All sources are unified into a single global view.',
  //   },
  //   dataAccessFine: {
  //     icon: ShieldLock,
  //     title: 'Data protection risks',
  //     problem: 'Sensitive data cannot be reliably restricted to the right roles.',
  //     solution: 'Access stays aligned with organizational roles over time.',
  //   },
  //   dataAccessUpdate: {
  //     icon: ManageAccounts,
  //     title: 'Access drift',
  //     problem: 'Access rules become outdated due to team turnover.',
  //     solution: 'Access can be defined per dataset or view.',
  //   },
  //   performances: {
  //     icon: Speed,
  //     title: 'Poor scalability',
  //     problem: 'Reporting tools slow down as data volumes grow.',
  //     solution: 'Performance remains fast and stable at scale.',
  //   },
  //   transformations: {
  //     icon: Schema,
  //     title: 'Fragile data processing',
  //     problem: 'Data processing is limited and break as forms evolve.',
  //     solution: 'Data processing handles form changes without rework, even for complex cases.',
  //   },
  //   dashboardInconsistent: {
  //     icon: DashboardCustomize,
  //     title: 'Inconsistent dashboards',
  //     problem: 'Dashboards are inconsistent and must be duplicated for translations.',
  //     solution: 'Dashboards follow shared rules and support multiple languages.',
  //   },
  // },
  // problem: {
  //   title: 'Problems',
  //   sync: 'Keeping databases, views and dashboards synchronized is fragile and hard to automate.',
  //   dataScattered: 'Data is spread across multiple sources, making a consistent global view difficult.',
  //   dataAccessUpdate: 'Access rules become outdated over time due to team turnover.',
  //   dataAccessFine: 'Fine-grained access control per role is hard to maintain on the same dataset.',
  //   performances: 'Reporting tools become slow and unstable as data volumes grows.',
  //   transformations: 'Data transformations and calculations are fragile and hard to maintain as forms change.',
  //   dashboardInconsistent: 'Dashboard designs are inconsistent and require duplication to handle multiple languages.',
  // },
  // solution: {
  //   title: 'Solutions',
  //   sync: 'All data, transformations and dashboards live in a single, centralized system.',
  //   dataScattered: 'Multiple data sources are unified into one consistent and reliable global view.',
  //   dataAccessUpdate: 'Access is managed centrally and stays aligned with organizational roles.',
  //   dataAccessFine: 'Access can be defined for specific parts of the dataset.',
  //   performances: 'By avoiding chained tools and exports, performance remains fast and stable as data grows.',
  //   transformations:
  //     'Data transformations remain robust as forms evolve, without relying on fragile, tool-specific formulas.',
  //   dashboardInconsistent:
  //     'Dashboards are built from shared rules and structures, ensuring consistency and easy multilingual support.',
  // },
  design: {
    title: 'Designed for clarity and comfort',
    desc: 'Fast.<br/>Intuitive design.<br/>Elegant visuals.<br/>Dark mode.<br/>Mobile-friendly.',
  },
  features: {
    title: 'Modern features. Finally.',
    list: {
      db: {
        title: 'Full control of your data',
        desc: 'A powerful, intuitive interface inspired by spreadsheets, designed to keep your <b>data consistent</b>.',
      },
      dashboard: {
        title: 'Custom dashboards',
        desc: 'Turn your data into interactive <b>dashboards</b>, updated in <b>real time</b> and easy to build in minutes.',
      },
      email: {
        title: 'Automated emails',
        desc: 'Set up <b>automatic email notifications</b> with flexible parameters and conditions, so the right people get the <b>right information at the right time</b>.',
      },
      access: {
        title: 'Automatic access control',
        desc: 'Accounts stay <b>in sync</b> with your organization. Define fine-grained <b>permissions by user, role, or group</b>, and keep datasets always up to date.',
      },
      kobo: {
        title: 'Seamless Kobo integration',
        desc: `Already using KoboToolbox and not ready to move on? No problem. <b>Import your data into NexusPortal</b> and keep everything automatically synchronized.`,
      },
      collaborative: {
        title: 'Real-time Collaborative',
        desc: `<b>Work together live</b>, see teammates' edits instantly and keep a <b>transparent history</b>.`,
      },
      smart: {
        title: `Transform data without limits`,
        desc: `Connect, transform, and combine data from multiple surveys with confidence. NexusPortal validates every step so even complex workflows run <b>safely and reliably</b>.`,
      },
      xls: {
        title: 'A new way to build XLS Forms',
        desc: `Stop uploading the same form over and over. <b>See changes instantly</b>, with clear indicators when something isn't valid.`,
      },
      repeat: {
        title: 'From impossible to intuitive',
        desc: `Forget complex workarounds for <b>begin_repeat</b> sections. NexusPortal presents them in a way that's easy to analyze.`,
      },
    },
  },
  testimonial: {
    title: 'Real Impact in the Field',
    desc: 'What teams achieved with NexusPortal.',
    list: {
      sacha: {
        shortContent: `Extremely <b>easy to use</b>, well organized, and accessible`,
        content: `Extremely easy to use, well organized, and accessible.<br/><br/>Once logged in, teams could instantly see <b>real-time progress against targets</b> and better understand their work, increasing awareness through transparent data.<br/><br/>The protection monitoring dashboard made the information feel “real” because it was easy to access and read.<br/><br/>Before NexusPortal, we struggled with <b>a lot of mistakes</b> and had to wait up to a month between Excel reports.<br/><br/>It's a brilliant project.`,
      },
      romane: {
        shortContent: `Made it easy to establish a secure referral system and helped prevent double counting`,
        content: `It has transformed how we manage protection information, setting a high standard for both <b>operational efficiency and compliance with data protection requirements</b>.<br/><br/>The platform made it easy to establish a secure referral system and helped <b>prevent double counting</b> when working with the same groups over multiple sessions.<br/><br/>The protection monitoring dashboard gave us <b>real-time access</b> and made creating analysis and visualization much easier.<br/><br/>As a Protection Coordinator, I could produce <b>high-quality protection information management products without needing extra IM staff</b>.<br/><br/>Reporting was just as simple, with what we jokingly called the <b>“one-click report” to ActivityInfo</b>, while other organizations struggled to meet OCHA's monthly requirements.`,
      },
      vladyslav: {
        shortContent: `Over 200 Kobo forms into a unified database [...] without manual syncing`,
        content: `With a team of just 2, we could <b>support the entire mission</b>. We brought together over 200 Kobo forms, made inconsistent by years of staff turnover and changing needs, into a <b>single, unified database</b>.<br/><br/>From it, we could automatically generate cluster and donor reports that were <b>always accurate and ready</b>.<br/><br/>This eliminated one of the main IM problems: the loss of a <b>single source of truth</b> when data is shared, copied, and quickly diverges.<br/><br/>It also allowed us to build a MEAL verification process, beneficiaries deduplication, CFM, etc. We could quickly build <b>dashboards and snapshots without manual syncing</b>.`,
      },
      isabelle: {
        shortContent: `This was of immense value to report to the cluster and communicate with donors.`,
        content: `NexusPortal helped me understand the enormous figures of people we were registering and supporting, and know exactly <b>when and what assistance they received</b>.<br/><br/>This was of immense value to report to the cluster and communicate with donors.`,
      },
      katrina: {
        shortContent: `Enhancing the overall quality and effectiveness of program implementation`,
        content: `NexusPortal is a platform that helps keep <b>humanitarian programming accountable</b> at a time when accountability is more critical than ever.<br/><br/>NexusPortal supports with oversight over <b>project progress, targeting, and trend analysis</b>, and supports in enhancing the overall quality and effectiveness of program implementation.`,
      },
      alix: {
        shortContent: `Highly adaptable and field-driven information management solution`,
        content: `The NexusPortal proved to be a <b>highly adaptable and field-driven information management solution</b>, offering full customization to our country needs, rapid iteration of new modules, and easy in-country maintenance by IM and ICT teams.<br/><br/>By integrating databases, activity tracking, targets, and geographic coverage into a <b>single real-time environment</b>, it effectively bridged the gap between IM/MEAL/CFM functions and field implementation, strengthened operational coherence and quick decision-making.<br/><br/><b>Automated reporting significantly reduced the burden of routine submissions</b>, while clear dashboards and feedback loops improved oversight, responsiveness, and accountability.<br/><br/>Overall, it delivered for us a very context-responsive, sustainable system that <b>streamlined workflows, reduced bureaucracy, and enabled teams to focus more on analysis and implementation</b> rather than administrative tasks.`,
      },
    } satisfies Record<string, {shortContent: string; content: string}>,
  },
  contactSection_: {
    title: 'Contact Us',
    paragraph:
      `<p>Curious how teams operating in Ukraine reduced days of manual reporting to just a few clicks, while keeping data reliable?</p>` +
      `Book a live demo, or write to <a href="mailto:contact@nexusportal.app">contact@nexusportal.app</a>.`,
  },
  contact: 'Contact',
  contact_: {
    metaTitle: `Book a demo | ${appName}`,
    metaDescription:
      'Book a short demo of NexusPortal, or ask us a question. Tell us which tools you use today and what makes your reporting difficult.',
    submitErrorCaptcha: `Verification failed. Please try again.`,
    arguments: {
      title: 'Start for free',
      list: ['Start for free', `If you're using Kobo, no migration needed`, `Built in field operation`],
    },
    targets: {
      title: 'NexusPortal is perfect for teams who',
      list: [
        'Use KoboToolbox and Excel for reporting',
        'Struggle with manual data cleaning and consolidation',
        'Need faster and more reliable dashboards',
      ],
    },
    submitSuccess: `Thanks! Your message has been sent. We'll get back to you within ${appConf.replyDelayDelay}.`,
    wantADemo: `I'd like a demo`,
    submitError: `Internal error.`,
    preferDirect: `Prefer email? Write to <a href="mailto:${appConf.contactEmail}">${appConf.contactEmail}</a>.`,
    title: `See if NexusPortal is a good fit for your team`,
    subTitle: `Book a short demo to discuss your current tools, your reporting challenges, and how NexusPortal could simplify your workflows.`,
    testimony: `Before NexusPortal, we struggled with a lot of mistakes and had to wait up to a month between Excel reports.`,
    testimonyAuthor: `Sacha Kuilman`,
    testimonyRole: `Area Programme Manager`,
    email: 'Work email',
    orgName: 'Organization name',
    roles: `What best describes you?`,
    roles_: ['Information Management', 'MEAL / M&E', 'Programme / Operations', 'HQ / Global team', 'Other'],
    tools: 'What tools do you currently use?',
    tools_: ['KoboToolbox', 'Excel', 'PowerBI', 'PowerApps', 'Ona', 'ActivityInfo', 'ArcGis', 'Custom tools', 'Other'],
    submit: 'Submit',
    message: `Message`,
    footer: `No spam. We reply within ${appConf.replyDelayDelay}.`,
  },
  faq: {
    title: `Questions? Answers.`,
    list: [
      {
        title: 'General',
        list: [
          {
            question: `Why was ${appName} created?`,
            answer: `
              <p>
                NexusPortal was born inside the Danish Refugee Council's Ukraine mission, <b>the largest mission DRC has ever run</b>.
                At that scale, traditional Information Management Systems <b>simply broke</b> down and became unmanageable.
              </p>
              <p>
                Over more than two years, it was continuously developed and improved, until it became clear that the solution <b>could benefit far beyond DRC</b>. The platform has since been redesigned to work across organizations, in a flexible and fully generic way. Scaling from large, complex operations to the needs of small missions.
              </p>
            `,
          },
          {
            question: `What is the added value of ${appName} compared to existing solutions?`,
            answer: `
              <p>
                Most information management workflows today are <b> fragmented across multiple</b> tools that were never designed to work together. 
              </p>
              <p>
                For example, data might be collected in KoboToolbox, exported to Excel, and then visualized in Power BI, therefore without proper access management or a reliable <b>single source of truth</b>. 
              </p>
              <p>
                This often leads to <b>scattered</b> systems, manual updates and a <b>loss of the overall picture</b>. 
                ${appName} solves this by bringing collection, integration, management, and visualization together into one secure, cohesive platform.
              </p>
            `,
          },
          {
            question: `Do I need to migrate my data?`,
            answer: `
              <ul>
              <li><p>
                If you are using <b>KoboToolbox</b>, you <b>don't need to manually migrate your data</b>. NexusPortal can <b>automatically import and keep your Kobo data synchronized</b>. 
                <br/>➡️ &nbsp;Updates made in NexusPortal will be reflected in KoboToolbox. 
                <br/>⬅️ &nbsp;Changes made in KoboToolbox will be detected and synced back to NexusPortal. 
              </p>
              <p>
                Once imported, your Kobo form data can be used in your workflow <b>just like any other form</b>.
                In short, you can start using NexusPortal <b>without disrupting your current processes</b>.
              </p>
              </li>
              <li>
                <p>
                  If your data is in <b>Excel files</b>, you can import them as well. Simply create a form that matches your data structure, and use NexusPortal's <b>Excel import feature</b>.
                </p>
              </li>
              <li>
                <p>
                  For any other data sources or special cases, <b>contact us</b> and we'll help you integrate your data into NexusPortal.
                </p>
              </li>
              </ul>
            `,
          },
        ],
      },
      {
        title: 'Pricing',
        list: [
          {
            question: `Can I use NexusPortal for free?`,
            answer: `
              <p>
                Yes. <b>A free tier</b> is available for personal use and small teams. 
              </p>
              <p>
                For larger organizations, we provide affordable pricing plans that cover infrastructure costs and support the long-term sustainability of the platform.
              </p>
            `,
          },
          {
            question: `What payment methods do you accept?`,
            answer: `
              <p>
                For now, we handle paid plans via <b>invoice and bank transfer</b>. After signing up for a paid plan, you'll receive an invoice with instructions to complete your payment. Paid plans will become automated via Stripe in the future.          
              </p>
            `,
          },
          {
            question: `Are there any hidden costs?`,
            answer: `
              <p>
                No, we are fully transparent about our pricing, and you can find all the details on our <b>Pricing page</b>. There are no setup fees or hidden costs, and pricing is simple.
              </p>
            `,
          },
          {
            question: `What happens if I exceed the usage limit?`,
            answer: `
              <p>
                You can contact us to update your plan and increase your usage limit.          
              </p>
            `,
          },
        ],
      },
      {
        title: 'Data protection',
        list: [
          {
            question: `Where is NexusPortal hosted?`,
            answer: `
              <p>NexusPortal is hosted by <b>Hetzner</b>, a German cloud provider.</p>
              <p>Application servers and file storage are located in <b>Finland</b>, ensuring compliance with <b>GDPR</b>.</p>
            `,
          },
          {
            question: `How is user access managed?`,
            answer: `
              <p>Access is managed through <b>organization accounts</b> such as Microsoft 365. User identity, role, and organizational information are <b>automatically synchronized</b>. When staff join, change roles, or leave the organization, access permissions are updated automatically without manual intervention.</p>
              <p>
                NexusPortal supports <b>fine-grained, rule-based access</b> control, allowing permissions to be restricted to <b>specific subsets of data</b>.
                This is especially useful for <b>sensitive data</b> and <b>case management</b>, ensuring users only see what is relevant to their role.
              </p>
            `,
          },
          {
            question: `How is data secured in NexusPortal?`,
            answer: `
              <p>NexusPortal is built with security by design.</p>
              <p>All traffic is encrypted via <b>HTTPS</b>, authentication relies on <b>JWT-based tokens</b>, and every action is <b>verified server-side</b>. Users can only access data they are explicitly authorized to see.</p>
            `,
          },
          {
            question: `Does NexusPortal sell or monetize data?`,
            answer: `
              <p>No.</p>
              <p>NexusPortal <b>does not sell, trade, or monetize user data</b> in any form.</p>
             `,
          },
        ],
      },
      {
        title: 'Features',
        list: [
          {
            question: `What can I do with NexusPortal?`,
            answer: `
              <p>
                NexusPortal centralizes your data from multiple sources, keeps it synchronized as it evolves, and turns it into <b>clean, structured datasets</b> ready for analysis and reporting.
                You can explore data, apply transformations, build dashboards, and share insights without constantly updating formulas or rebuilding processes when forms or data change.
              </p>
            `,
          },
          {
            question: `Which data sources does NexusPortal support?`,
            answer: `<p>Teams can <b>collect data directly within the platform</b>.</p>
           <p>They can also import <b>KoboToolbox forms</b> and keep them automatically synchronized as data evolves.</p>
           <p>Additionally, the platform supports importing data from <b>CSV</b> and <b>Excel (XLS/XLSX)</b> files.</p>`,
          },
          {
            question: 'Why does NexusPortal integrate with KoboToolbox?',
            answer: `
              <p>
                NexusPortal was originally built during the <b>DRC Ukraine mission</b>, where all data was managed in <b>KoboToolbox</b>. The first version of NexusPortal acted as a wrapper around KoboToolbox, adding <b>essential features for field operations</b> and extending its analytical and reporting capabilities.
              </p>
              <p>
                Because many organizations and humanitarian missions already rely on KoboToolbox and may not want to migrate their existing data, NexusPortal retains this integration. Data is <b>automatically imported and kept synchronized</b> between KoboToolbox and NexusPortal, allowing teams to build on their existing workflows without disruption.
              </p>
            `,
          },
          {
            question: 'Can I use NexusPortal without KoboToolbox?',
            answer: `
              <p>
                <b>Yes.</b> While NexusPortal integrates with KoboToolbox, it is not required.
              </p>
              <p>
                You can import data from <b>CSV and Excel (XLS/XLSX)</b> files, or <b>collect data directly within NexusPortal</b>. These data sources benefit from the same synchronization, transformation, and access control features, with better performances.
              </p>
              <p>
                This allows organizations to use NexusPortal as a standalone data platform, or alongside KoboToolbox, depending on their needs and existing workflows.
              </p>
            `,
          },
        ],
      },
    ],
  },
  actions: 'Actions',
  actions_: {
    metaTitle: `Combine survey forms and automate reports with actions | ${appName}`,
    metaDescription:
      'Map every form into one clean table, then reduce it to the report you send. One source of truth, and no more copy and paste every month.',
    title: 'Write the rule once, keep your data consistent',
    subTitle:
      'Actions turn the submissions of all your forms into one clean table, then into the report you send. One source of truth, and no more repetitive manual work.',
    flow: {
      caption: 'The example of this page: two forms become one clean table, then one report.',
      sources: [
        {title: 'Cash form', desc: '3 submissions'},
        {title: 'Shelter form', desc: '2 submissions'},
      ],
      map: 'Map',
      unified: {title: 'Clean table', desc: '5 rows, same columns'},
      reduce: 'Reduce',
      report: {title: 'Report', desc: '2 rows of totals'},
    },
    problem: {
      title: 'Your forms do not speak the same language',
      desc: 'A cash form and a shelter form both ask where the household lives and who funds the help. But <b>each form has its own words for it</b>.',
      forms: [
        {
          title: 'Cash form',
          caption: 'Kharkiv is “kharkiv”, and BHA is “bhab”.',
          table: {
            head: ['id', 'oblast', 'donor', 'hh_size'],
            tintedColumns: [1, 2],
            body: [
              ['c-101', 'kharkiv', 'bhab', '3'],
              ['c-102', 'sumy', 'echo', '2'],
              ['c-103', 'kharkiv', 'bhab', '4'],
            ],
          },
        },
        {
          title: 'Shelter form',
          caption: 'Kharkiv is “KHK”, and BHA is “usaid_bha”.',
          table: {
            head: ['id', 'region', 'funded_by', 'people'],
            tintedColumns: [1, 2],
            body: [
              ['s-201', 'KHK', 'usaid_bha', '5'],
              ['s-202', 'SUM', 'echo', '1'],
            ],
          },
        },
      ],
      result:
        'How many people did BHA help in Kharkiv? To answer, someone exports both files, renames the columns, replaces the codes, pastes the rows together and adds them up. Then <b>does it all again next month</b>. One forgotten step, and <b>two reports give two different numbers</b>.',
    },
    kinds: {
      title: 'An action does this work for you',
      desc: 'An action is <b>a rule you write once</b>, and NexusPortal applies it to all your data. There are two kinds.',
      list: [
        {
          title: 'Map',
          rule: 'One submission in, one clean row out',
          desc: 'It <b>translates</b> each form into the same columns and the same words. The result is a <b>unified database</b>.',
        },
        {
          title: 'Reduce',
          rule: 'Many rows in, one row of totals out',
          desc: 'It <b>groups</b> similar rows together and calculates their totals. The result is an <b>aggregated database</b>.',
        },
      ],
    },
    map: {
      title: 'Map: translate every form into the same table',
      desc: 'Each form has its own action, which handles <b>one submission at a time</b>. Let’s follow submission s‑201 of the shelter form.',
      steps: {
        title: 'What happens to s-201',
        caption: 'Every answer lands in the standard column, with the standard word.',
        table: {
          head: ['Shelter form', 'The rule', 'Clean table'],
          tintedColumns: [2],
          body: [
            ['(not asked)', 'Always “shelter”', 'sector: shelter'],
            ['region: KHK', 'Becomes kharkiv', 'region: kharkiv'],
            ['funded_by: usaid_bha', 'Becomes bha', 'donor: bha'],
            ['people: 5', 'Keep it as it is', 'people: 5'],
          ],
        },
      },
      codeTitle: 'The same rule, as an action',
      codeCaption: 'The action of the shelter form. The cash form has its own.',
      output: {
        title: 'The result: one clean table',
        caption: 'The unified database. Both forms now use the same columns and the same words.',
        table: {
          head: ['from', 'sector', 'region', 'donor', 'people'],
          tintedColumns: [2, 3],
          body: [
            ['c-101', 'cash', 'kharkiv', 'bha', '3'],
            ['c-102', 'cash', 'sumy', 'echo', '2'],
            ['c-103', 'cash', 'kharkiv', 'bha', '4'],
            ['s-201', 'shelter', 'kharkiv', 'bha', '5'],
            ['s-202', 'shelter', 'sumy', 'echo', '1'],
          ],
        },
      },
    },
    reduce: {
      title: 'Reduce: turn many rows into one total',
      desc: 'You choose what makes a group, here <b>the region and the donor</b>. All the rows with the same region and the same donor <b>become a single row</b>.',
      input: {
        title: 'The clean table, in two groups',
        caption: 'Same color, same region and same donor.',
        table: {
          head: ['from', 'region', 'donor', 'people'],
          groups: [0, 0, 0, 1, 1],
          body: [
            ['c-101', 'kharkiv', 'bha', '3'],
            ['c-103', 'kharkiv', 'bha', '4'],
            ['s-201', 'kharkiv', 'bha', '5'],
            ['c-102', 'sumy', 'echo', '2'],
            ['s-202', 'sumy', 'echo', '1'],
          ],
        },
      },
      output: {
        title: 'The report: one row per group',
        caption: 'BHA helped 3 + 4 + 5 = 12 people in Kharkiv.',
        table: {
          head: ['region', 'donor', 'households', 'people'],
          groups: [0, 1],
          body: [
            ['kharkiv', 'bha', '3', '12'],
            ['sumy', 'echo', '2', '3'],
          ],
        },
      },
      codeTitle: 'The same rule, as an action',
      codeCaption: 'It runs once per group: count the rows, then add up the people.',
    },
    truth: {
      title: 'A single source of truth',
      desc: 'Data is entered and corrected <b>in one place, your forms</b>. The clean table and the report are <b>calculated from them</b>, never retyped by hand.',
      list: [
        {
          title: 'A new submission arrives',
          desc: 'Its clean row is <b>added to the unified database by itself</b>.',
        },
        {
          title: 'You find a mistake',
          desc: 'Correct it once, in the form, then click Re-build. <b>The clean table and the report get the same correction</b>.',
        },
        {
          title: 'A donor code changes',
          desc: 'Change one line in the action, then click Re-build. <b>Every row follows, old and new</b>.',
        },
        {
          title: 'The next report is due',
          desc: 'Click Re-build. <b>The same calculation runs on all your data</b>, with nothing to copy or paste.',
        },
      ],
    },
    power: {
      title: 'A lot of power, for a fair amount of complexity',
      desc: 'Actions are probably <b>the most powerful feature of NexusPortal to keep your data consistent</b>. They are also one of the most complex: you agree on common columns, then you write each rule as a short script in TypeScript. But <b>you do that work once</b>, while copying and pasting comes back with every report.',
      imageAlt: 'An action in the editor, with the questions of the form suggested while typing',
      imageCaption: 'The editor suggests the questions of your form as you type, and underlines mistakes.',
      links: [
        {label: 'Write an action', href: '/docs/actions'},
        {label: 'Unified database', href: '/docs/unified-database'},
        {label: 'Aggregated database', href: '/docs/aggregated-database'},
      ],
    },
    cta: {
      title: 'Start with two forms',
      desc: 'Pick two forms that ask the same thing in different words, and bring them together.',
    },
  },
  repeatGroups: 'Repeat groups',
  repeatGroups_: {
    metaTitle: `Analyze XLSForm repeat groups (begin_repeat) | ${appName}`,
    metaDescription:
      'See begin_repeat data as rows, as columns or in its own table. Filter household members by age, gender or disability, with no export and no formula.',
    title: 'Repeat groups you can finally analyze',
    subTitle:
      'See everything inside a begin_repeat as rows, as columns or in its own table. Count people, not just households, with no export and no formula.',
    coverAlt: 'The menu of the data table, with household members shown as new rows',
    coverCaption: 'One menu in the data table changes how the household members are shown.',
    form: {
      title: 'What a begin_repeat looks like',
      desc: 'A household survey asks the same questions about each person. In your XLSForm, <b>you write them once</b>, between begin_repeat and end_repeat. In the form, <b>they come back for every member of the household</b>.',
      xlsForm: {
        title: 'You write the questions once',
        caption: 'The survey sheet of the XLSForm.',
        table: {
          head: ['type', 'name', 'label'],
          repeatFromRow: 1,
          repeatToRow: 5,
          body: [
            ['select_one status', 'status', 'Status'],
            ['begin_repeat', 'member', 'Household members'],
            ['integer', 'age', 'Age'],
            ['select_one gender', 'gender', 'Gender'],
            ['select_one yes_no', 'disability', 'Disability'],
            ['end_repeat', '', ''],
          ],
        },
      },
      filled: {
        title: 'You answer them for each person',
        caption: 'One household, three people. Find it in the tables below as 1fa534a644.',
        household: {label: 'Status', value: 'IDP', options: ['IDP', 'Resident']},
        group: 'Household members',
        add: 'Add a household member',
        questions: [
          {label: 'Age'},
          {label: 'Gender', options: ['Female', 'Male']},
          {label: 'Disability', options: ['Yes', 'No']},
        ],
        members: [
          ['36', 'Female', 'No'],
          ['71', 'Female', 'Yes'],
          ['12', 'Male', 'No'],
        ],
      },
    },
    transition: {
      title: 'Your data goes from 2D to 3D',
      desc: 'Without a repeat, your data is flat: <b>one row per household, one column per question</b>. With a repeat, <b>each row holds a table of its own</b>, with all the people of the household. This is what often makes repeat groups complicated to deal with. NexusPortal gives you <b>three ways to bring them back to a simple table</b>.',
    },
    views: {
      ownTable: {
        title: 'Its own table, one click away',
        desc: 'Each repeat group has its own tab, next to the data of the form. Open it and you get <b>one row per person, ready to filter, sort and export</b>.',
        caption: 'The Household members tab: one row per person.',
        tabs: ['Data', 'Household members'],
        table: {
          head: ['ID', 'Age', 'Gender', 'Disability'],
          repeatFrom: 1,
          repeatTo: 3,
          body: [
            ['1fa534a644#1', '36', 'Female', 'No'],
            ['1fa534a644#2', '71', 'Female', 'Yes'],
            ['1fa534a644#3', '12', 'Male', 'No'],
            ['6fa5b10431#1', '41', 'Male', 'No'],
            ['6fa5b10431#2', '64', 'Female', 'Yes'],
          ],
        },
      },
      rows: {
        title: 'How many elderly IDP women have a disability?',
        desc: 'Displacement status belongs to the household. Age, gender and disability belong to the person. Choose New rows, and <b>each person gets a row in the main table with the answers of their household</b>. <b>Filter on both at once</b> and you have your number.',
        caption: 'Four filters, and the answer: 2 women.',
        filters: ['Status: IDP', 'Gender: Female', 'Age: 60+', 'Disability: Yes'],
        table: {
          head: ['ID', 'Status', 'Age', 'Gender', 'Disability'],
          repeatFrom: 2,
          repeatTo: 4,
          matches: [1, 6],
          body: [
            ['1fa534a644#1', 'IDP', '36', 'Female', 'No'],
            ['1fa534a644#2', 'IDP', '71', 'Female', 'Yes'],
            ['1fa534a644#3', 'IDP', '12', 'Male', 'No'],
            ['6fa5b10431#1', 'Resident', '41', 'Male', 'No'],
            ['6fa5b10431#2', 'Resident', '64', 'Female', 'Yes'],
            ['347cba0e6f#1', 'IDP', '29', 'Female', 'No'],
            ['347cba0e6f#2', 'IDP', '68', 'Female', 'Yes'],
          ],
        },
      },
      columns: {
        title: 'The whole household on one line',
        desc: 'Choose New columns to keep <b>one row per household, with its members side by side</b>. You read a whole family at a glance.',
        caption: 'One row per household, one set of columns per person.',
        table: {
          head: ['ID', 'Status', '[0] Age', '[0] Gender', '[1] Age', '[1] Gender', '[2] Age', '[2] Gender'],
          repeatFrom: 2,
          repeatTo: 7,
          body: [
            ['1fa534a644', 'IDP', '36', 'Female', '71', 'Female', '12', 'Male'],
            ['6fa5b10431', 'Resident', '41', 'Male', '64', 'Female', '', ''],
            ['347cba0e6f', 'IDP', '29', 'Female', '68', 'Female', '', ''],
          ],
        },
      },
    },
    more: {
      title: 'Everywhere you use your data',
      list: [
        {
          title: 'From a household to its members',
          desc: 'The main table shows how many people each household has. <b>Click the number</b> to open them in their own table.',
        },
        {
          title: 'Repeats inside repeats',
          desc: 'A group inside another group, such as the illnesses of each person, has <b>its own tab and its own table</b> too.',
        },
        {
          title: 'Dashboards that count people',
          desc: 'Pick a question from a repeat group, and <b>the chart counts people instead of households</b>.',
        },
        {
          title: 'Excel files already organized',
          desc: 'Export the form, and <b>each repeat group comes on its own sheet</b>, with the ID of the submission on every row.',
        },
      ],
      link: 'Read the repeat groups guide',
    },
    comparison: {
      title: 'What other tools do with begin_repeat',
      desc: 'KoboToolbox and ODK give you the people in <b>a separate sheet or file</b>. <b>Linking them back to their household is up to you</b>, in Excel, Power BI or R.',
      columns: [appName, 'KoboToolbox', 'ODK Central'],
      iconLabels: {yes: 'Included', work: 'Possible, with extra work', no: 'Not available'},
      rows: [
        {
          label: 'Own table for each group',
          cells: [
            {icon: 'yes', verdict: 'One click', detail: 'A tab for each group, always up to date'},
            {icon: 'work', verdict: 'After an Excel export', detail: 'A separate sheet in the file. The CSV export leaves repeats out'},
            {icon: 'work', verdict: 'After an export', detail: 'A separate CSV file, or a table in the data feed to open in another tool'},
          ],
        },
        {
          label: 'One row per person in the main table',
          cells: [
            {icon: 'yes', verdict: 'New rows', detail: 'Each person, with the answers of their household'},
            {icon: 'no', verdict: 'Not available', detail: 'All the answers of a household share one cell, separated by commas'},
            {icon: 'no', verdict: 'Not available', detail: 'The table has one row per submission, without the repeats'},
          ],
        },
        {
          label: 'One set of columns per person',
          cells: [
            {icon: 'yes', verdict: 'New columns', detail: 'The members side by side, one row per household'},
            {icon: 'no', verdict: 'Not available', detail: 'One column per question, for the whole household'},
            {icon: 'no', verdict: 'Not available', detail: 'The table has no column for the repeats'},
          ],
        },
        {
          label: 'Count elderly IDP women with a disability',
          cells: [
            {icon: 'yes', verdict: 'Four filters', detail: 'On the household and the person, in the same table'},
            {
              icon: 'work',
              verdict: 'Two sheets to merge first',
              detail: 'Match _index with _parent_index in Power Query, then filter in Excel',
            },
            {
              icon: 'work',
              verdict: 'Two files to join first',
              detail: 'Match them with PARENT_KEY. The table itself filters by sender, date and review status',
            },
          ],
        },
        {
          label: 'Charts that count people',
          cells: [
            {icon: 'yes', verdict: 'In your dashboards', detail: 'Use a question from a repeat group like any other'},
            {icon: 'no', verdict: 'Not available', detail: 'Reports and maps leave repeat groups out'},
            {icon: 'work', verdict: 'In another tool', detail: 'Connect Excel, Power BI or R, and link the tables there'},
          ],
        },
      ] satisfies {label: string; cells: {icon: 'yes' | 'work' | 'no'; verdict: string; detail: string}[]}[],
    },
    cta: {
      title: 'Try it with your own repeat groups',
      desc: 'Connect a Kobo form or import your XLSForm, and open the first group.',
    },
  },
  powerBiAlternative: 'Power BI alternative',
  powerBiAlternative_: {
    metaTitle: `Power BI alternative for KoboToolbox dashboards | ${appName}`,
    metaDescription:
      'Turn your KoboToolbox data into live dashboards with maps, charts and filters, without Power BI. Nothing to export or refresh. Try the live demo.',
    title: 'Turn your Kobo data into live dashboards, without Power BI',
    subTitle:
      'Connect your KoboToolbox forms, add your charts and share a link. No exports to refresh and no separate BI tool to learn.',
    demoAlt: 'Protection monitoring dashboard with key figures, a map of Ukraine by region and household status',
    demoCaption: 'Live demo with sample data. Click it to explore, no account needed.',
    steps: {
      title: 'From Kobo form to dashboard in three steps',
      list: [
        {
          title: 'Connect your Kobo account',
          desc: 'Paste your API token, choose your forms and import the submissions you already have. New ones then arrive by themselves.',
          link: 'Connect your Kobo forms',
          href: '/docs/connect-kobotoolbox',
        },
        {
          title: 'Add your charts',
          desc: 'Choose a chart and a question, then drag and resize it on the page. There is no formula to write.',
          link: 'Create a dashboard',
          href: '/docs/create-a-dashboard',
        },
        {
          title: 'Publish and share a link',
          desc: 'Your readers open the dashboard in their browser, without an account. The figures stay up to date by themselves.',
          link: 'Publish and share',
          href: '/docs/publish-a-dashboard',
        },
      ],
    },
    features: {
      title: 'Your readers find their own answers',
      list: [
        {
          title: 'Click to filter',
          desc: 'A click on a region or a bar filters the whole dashboard. Readers can also change the period.',
        },
        {
          title: 'One dashboard, several languages',
          desc: 'Readers choose their language. The answers use the translations already in your form, and you translate the titles.',
        },
        {
          title: 'See what changed',
          desc: 'Show how each figure moved compared with a past period, such as 90 days ago.',
        },
        {
          title: 'Your colors',
          desc: 'Set the main color, the background and the style of the charts once for the whole dashboard.',
        },
      ],
      link: 'See all the charts and maps',
      imageAlt: 'The same dashboard after a click on one region of the map: every figure now covers that region only',
      imageCaption: 'After a click on one region, every figure covers that region only.',
    },
    comparison: {
      title: `${appName} or Power BI for your Kobo data?`,
      desc: 'Go from your Kobo form to a live dashboard with charts, maps and key figures. No separate BI tool to learn, and you can change it yourself whenever your needs change.',
      columns: [appName, 'Power BI'],
      winLabel: 'Advantage',
      extraWorkLabel: 'Possible, with extra work',
      rows: [
        {
          label: 'New submissions',
          nexusPortal: {verdict: 'Arrive by themselves', detail: 'No refresh to schedule, nothing to keep running'},
          powerBi: {
            verdict: 'Refresh to set up and watch',
            detail:
              '8 a day at most on a Pro schedule. A renamed or deleted question can make it fail, and it pauses after two months without a visit',
          },
        },
        {
          label: 'Connecting Kobo',
          nexusPortal: {verdict: 'One connection', detail: 'Connect your Kobo account once, then pick your forms'},
          powerBi: {
            verdict: 'One link per form',
            detail: 'Each form needs its own export link, in a desktop app that only runs on Windows',
          },
        },
        {
          label: 'Building',
          nexusPortal: {verdict: 'Drag and drop', detail: 'Choose a chart and a question, then place it on the page'},
          powerBi: {
            verdict: 'Data to prepare first',
            detail: 'Import it, work on it in Power Query, then build each visual',
          },
        },
        {
          label: 'Consistent design',
          nexusPortal: {
            verdict: 'Consistent by default',
            detail: 'One theme for the whole dashboard, and charts that snap to the same grid',
          },
          powerBi: {
            verdict: 'Aligned by hand',
            detail: 'Place and size the visuals yourself, page after page, chart after chart',
          },
        },
        {
          label: 'On a phone',
          nexusPortal: {verdict: 'Adapts by itself', detail: 'No second version to design'},
          powerBi: {
            verdict: 'Second layout to build',
            detail: 'One to create for each page. Not available with public links',
          },
        },
        {
          label: 'Large data',
          nexusPortal: {
            verdict: 'Loads only what it needs',
            detail: 'Just the answers its charts use, with no data model to optimize',
          },
          powerBi: {
            verdict: 'Slows down with volume',
            detail: 'The more data a visual shows, the slower it loads. With Pro, a data model stops at 1 GB',
          },
        },
        {
          label: 'Several languages',
          nexusPortal: {
            verdict: 'One dashboard for all',
            detail: 'Answers use the translations of your form, and each reader picks a language',
          },
          powerBi: {
            verdict: 'One copy per language',
            detail: "Duplicate your dashboard, change the labels and maintain the copy to ensure it doesn't diverge",
          },
        },
        {
          label: 'Sharing',
          nexusPortal: {verdict: 'Just send a link', detail: 'Your readers need no account and no license'},
          powerBi: {
            verdict: 'Admin or licenses needed',
            detail:
              'A public link if your administrator enables it. Otherwise, each reader needs a paid license, unless your organization has Premium or Fabric capacity',
          },
        },
        {
          label: 'Price',
          nexusPortal: {verdict: 'One plan for the team', detail: 'Unlimited users, and free to start'},
          powerBi: {
            verdict: 'Paid per user',
            detail: 'Everyone who publishes for the team needs a Pro or Premium Per User license',
          },
        },
      ],
      sources: 'Sources:',
      sourceLinks: [
        {label: 'KoboToolbox with Power BI', href: 'https://support.kobotoolbox.org/connect_excel_powerbi.html'},
        {
          label: 'Power BI public links',
          href: 'https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-publish-to-web',
        },
        {
          label: 'Power BI sharing and licenses',
          href: 'https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-share-dashboards',
        },
        {
          label: 'Power BI in several languages',
          href: 'https://learn.microsoft.com/en-us/power-bi/guidance/multiple-language-translation',
        },
        {label: 'Power BI refresh', href: 'https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data'},
        {
          label: 'Power BI mobile layout',
          href: 'https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-create-mobile-optimized-report-mobile-layout-view',
        },
        {
          label: 'Power BI alignment',
          href: 'https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-gridlines-snap-to-grid',
        },
        {
          label: 'Power BI performance',
          href: 'https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization',
        },
        {
          label: 'Power BI model size',
          href: 'https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction',
        },
      ],
    },
    faq: [
      {
        question: 'Do we have to stop using KoboToolbox?',
        answer: `<p>No. You keep building your forms and collecting data in KoboToolbox. ${appName} keeps its own copy of the submissions and builds the dashboards from it. See <a href="/docs/kobotoolbox-sync">how synchronization works</a>.</p>`,
      },
      {
        question: 'How fresh are the figures?',
        answer: `<p>New submissions arrive by themselves. Changes made to older ones in KoboToolbox are synced every night, or as soon as you click <b>Sync</b>.</p>`,
      },
      {
        question: 'Can one dashboard combine several Kobo forms?',
        answer: `<p>Yes. Bring your forms together in one <a href="/docs/unified-database">unified database</a>, then build a single dashboard on top, so your team sees the whole picture in one place.</p>`,
      },
      {
        question: 'Who can see a published dashboard?',
        answer: `<p>You decide: share it with anyone who has the link, or keep it private to your team.</p>`,
      },
      {
        question: 'Is it free?',
        answer: `<p>Yes, up to 500 new submissions per month, with unlimited dashboards. The Kobo submissions you import when you connect a form don't count. See the <a href="/pricing">pricing page</a> for larger volumes.</p>`,
      },
    ],
    cta: {
      title: 'Try it with one of your Kobo forms',
      desc: 'Start for free, or show us your current report and we will look at it together.',
    },
  },
  pricing: 'Pricing',
  pricing_: {
    metaTitle: `Pricing: free plan, paid from $150/month | ${appName}`,
    metaDescription:
      'NexusPortal is free up to 500 submissions per month. Paid plans start at $150 per month, with unlimited forms, dashboards and team members.',
    freeTrial: 'Start <b>30-day free trial</b> · No credit card',
    title: 'Start free. Scale when your data grows.',
    subTitle: `No limits on team size. No hidden costs. Pricing grows with your submissions.`,
    perWorkspace: `Plan applies for one workspace. A workspace is designed for a single mission or project.`,
    // workspaceIs: `A workspace is designed for a single mission or project.`,
    // workspaceBilledSplit: `Each workspace is separate. Capacity limits and prices apply per workspace. A workspace is better designed for one mission.`,
    starter: 'Starter',
    mission: 'Mission',
    impact: 'Scale',
    enterprise: 'Enterprise',
    formBuilder: 'Form builder',
    koboImports: 'Import from KoboToolbox',
    koboImportsTooltip:
      'You can import all your existing forms, regardless of the number of submissions. From then on, each new Kobo submission imported into NexusPortal will count toward your submissions limit.',
    maxSubmissions: 'Submissions/month',
    maxForms: 'Number of forms',
    maxAutomaticDatabases: 'Auto-generated databases',
    maxDashboards: 'Real-time dashboards',
    automaticEmails: 'Automatic emails',
    fileStorageGb: 'File storage',
    maxUsers: 'Team members',
    maxGroups: 'User groups',
    customUserRoles: 'Custom user roles',
    supportContact: 'Support contact',
    supportContactEmail: 'Direct email support',
    guidedSupport: `Guided setup`,
    maxWorkspaces: 'Workspaces',
    startFreeTrial: 'Start free trial',
    getStarted: 'Get started',
    contactUs: 'Contact us',
    free: 'Free',
    unlimited: 'Unlimited',
    features: 'Features',
  },
  edit: `Edit`,
  cookiePreferences: `Cookie Preferences`,
  cookieBanner: {
    title: 'Help us improve by allowing anonymous analytics. No ads, no tracking across sites.',
    accept: 'Accept',
    deny: 'Deny',
  },
}
