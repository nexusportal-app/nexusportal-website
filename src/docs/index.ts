/**
 * Menu of the documentation, in reading order. Each entry is the name of a file of this folder, without `.md`,
 * and its address: `data-table` is `data-table.md`, served at /docs/data-table.
 */
export const docsSections: {title: string; description: string; pages: string[]}[] = [
  {
    title: 'Getting started',
    description: 'What NexusPortal does, and your first form.',
    pages: ['introduction', 'quick-start', 'sign-in-and-workspaces', 'interface', 'glossary'],
  },
  {
    title: 'Forms',
    description: 'Build forms, translate them and collect data.',
    pages: [
      'create-an-xlsform',
      'create-a-form',
      'form-editor',
      'translate-a-form',
      'form-versions',
      'collect-data',
      'offline-collection',
    ],
  },
  {
    title: 'KoboToolbox',
    description: 'Use your Kobo forms without moving your data.',
    pages: ['connect-kobotoolbox', 'kobotoolbox-sync'],
  },
  {
    title: 'Data',
    description: 'Filter, check, correct and trace submissions.',
    pages: [
      'data-table',
      'edit-and-validate-submissions',
      'repeat-groups',
      'export-data',
      'import-data',
      'change-history',
    ],
  },
  {
    title: 'Combine data',
    description: 'Bring several forms into one table.',
    pages: ['unified-database', 'actions', 'aggregated-database'],
  },
  {
    title: 'Dashboards',
    description: 'Turn submissions into live charts and maps.',
    pages: [
      'create-a-dashboard',
      'dashboard-widgets',
      'dashboard-filters-and-comparison',
      'dashboard-languages-and-theme',
      'publish-a-dashboard',
    ],
  },
  {
    title: 'Automatic emails',
    description: 'Tell people when a form is submitted.',
    pages: ['email-notifications'],
  },
  {
    title: 'Access and team',
    description: 'Decide who sees which data.',
    pages: ['access-rules', 'users-and-groups'],
  },
  {
    title: 'Plans and security',
    description: 'Limits, hosting and data protection.',
    pages: ['plans-and-limits', 'data-security'],
  },
]
