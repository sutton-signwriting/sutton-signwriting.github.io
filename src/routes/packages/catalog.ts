import { signMaker } from '../../lib/signmaker';

export const groups = [
  { language: 'JavaScript', packages: ['core', 'font-ttf', 'font-db', 'sgnw-components', 'SignMaker'] },
  { language: 'Python', packages: ['core-py', 'font-py'] },
  { language: 'PHP', packages: ['core-php'] }
] as const;

export const environments = ['Browser', 'Node.js', 'Python', 'PHP'] as const;
export type Package = typeof groups[number]['packages'][number];
type Environment = typeof environments[number];

export const tasks: { task: string; choices: Partial<Record<Environment, Package>> }[] = [
  { task: 'Process and convert', choices: { Browser: 'core', 'Node.js': 'core', Python: 'core-py', PHP: 'core-php' } },
  { task: 'Render images', choices: { Browser: 'font-ttf', 'Node.js': 'font-db', Python: 'font-py' } },
  { task: 'Display web components', choices: { Browser: 'sgnw-components' } },
  { task: 'Embed an editor', choices: { Browser: 'SignMaker' } }
];

const cdn = 'https://cdn.jsdelivr.net/npm/@sutton-signwriting/';
export const ttf = cdn + 'font-ttf@1.6.0/';
export const components = cdn + 'sgnw-components@1.2.0/dist/sgnw-components/sgnw-components.esm.js';

function npmResources(name: Lowercase<Package>, distribution: string, label = 'Browser module') {
  return [
    { label: 'GitHub repository', href: 'https://github.com/sutton-signwriting/' + name },
    { label: 'npm registry', href: 'https://www.npmjs.com/package/@sutton-signwriting/' + name },
    { label, href: distribution }
  ];
}

function pythonDistribution(name: 'core-py' | 'font-py') {
  return 'sutton-signwriting-' + name.slice(0, -3);
}

const phpDistribution = 'sutton-signwriting/core';

export function installation(name: Package) {
  if (name === 'core-php') {
    return { distribution: phpDistribution, command: 'composer require ' + phpDistribution };
  }
  if (name === 'core-py' || name === 'font-py') {
    const distribution = pythonDistribution(name);
    return { distribution, command: `python -m pip install ${distribution} typing-extensions` };
  }
  const distribution = '@sutton-signwriting/' + name.toLowerCase();
  return { distribution, command: 'npm install ' + distribution };
}

function pythonResources(name: 'core-py' | 'font-py') {
  return [
    { label: 'GitHub repository', href: 'https://github.com/sutton-signwriting/' + name },
    { label: 'PyPI', href: 'https://pypi.org/project/' + pythonDistribution(name) + '/' }
  ];
}

export const resources: Partial<Record<Package, ReturnType<typeof npmResources>>> = {
  SignMaker: [
    { label: 'Open SignMaker', href: signMaker.editor },
    { label: 'Integration demo', href: signMaker.demo },
    ...npmResources(signMaker.package,
      `https://registry.npmjs.org/@sutton-signwriting/signmaker/-/signmaker-${signMaker.version}.tgz`, 'npm tarball')
  ],
  'core-php': [
    { label: 'GitHub repository', href: 'https://github.com/sutton-signwriting/core-php' },
    { label: 'Packagist', href: 'https://packagist.org/packages/' + phpDistribution }
  ],
  'core-py': pythonResources('core-py'),
  'font-py': pythonResources('font-py'),
  core: npmResources('core', cdn + 'core@2.0.1/core.mjs'),
  'font-ttf': npmResources('font-ttf', ttf + 'index.mjs'),
  'font-db': npmResources('font-db',
    'https://registry.npmjs.org/@sutton-signwriting/font-db/-/font-db-2.2.0.tgz', 'npm tarball'),
  'sgnw-components': npmResources('sgnw-components', components)
};

export function documentation(name: Package) {
  return name === 'SignMaker'
    ? `https://github.com/sutton-signwriting/signmaker/blob/v${signMaker.version}/README.md`
    : `https://www.sutton-signwriting.io/${name}/`;
}
