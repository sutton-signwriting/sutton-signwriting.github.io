export const groups = [
  { language: 'JavaScript', packages: ['core', 'font-ttf', 'font-db', 'sgnw-components', 'SignMaker'] },
  { language: 'Python', packages: ['core-py', 'font-py'] },
  { language: 'PHP', packages: ['core-php'] }
] as const;

export const environments = ['Browser', 'Node.js', 'Python', 'PHP'] as const;
type Package = typeof groups[number]['packages'][number];
type Environment = typeof environments[number];

export const tasks: { task: string; choices: Partial<Record<Environment, Package>> }[] = [
  { task: 'Process and convert', choices: { Browser: 'core', 'Node.js': 'core', Python: 'core-py', PHP: 'core-php' } },
  { task: 'Render images', choices: { Browser: 'font-ttf', 'Node.js': 'font-db', Python: 'font-py' } },
  { task: 'Display web components', choices: { Browser: 'sgnw-components' } },
  { task: 'Embed an editor', choices: { Browser: 'SignMaker' } }
];

export const resources: Partial<Record<Package, { label: string; href: string }[]>> = {
  core: [
    { label: 'GitHub repository', href: 'https://github.com/sutton-signwriting/core' },
    { label: 'npm registry', href: 'https://www.npmjs.com/package/@sutton-signwriting/core' },
    { label: 'Browser module', href: 'https://cdn.jsdelivr.net/npm/@sutton-signwriting/core@2.0.1/core.mjs' }
  ]
};
