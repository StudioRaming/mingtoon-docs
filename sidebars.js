// @ts-check

// Organized around the user's real workflow and the 0.1.18 8-tab Inspector
// (기본 / 그림자 / 재질 / 림 / 효과 / 캐릭터 / 화면 / 고급).
// Category labels are translated in
// i18n/<locale>/docusaurus-plugin-content-docs/current.json.

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docsSidebar: [
    'intro',
    {
      type: 'category',
      label: '시작하기',
      collapsed: false,
      items: [
        'getting-started/installation',
        'getting-started/first-material',
        'guides/inspector',
      ],
    },
    {
      type: 'category',
      label: '변환 · 관리 · 내보내기',
      collapsed: false,
      items: [
        'workflow/setup-wizard',
        'workflow/character-manager',
        'workflow/liltoon-conversion',
        'workflow/build-optimization',
        'workflow/bake-and-restore',
      ],
    },
    {
      type: 'category',
      label: '룩 만들기',
      collapsed: false,
      items: [
        {
          type: 'category',
          label: '기본 · 그림자 · 림',
          collapsed: false,
          items: [
            'guides/basics',
            'guides/light-and-shadow',
            'guides/shadow-pattern',
            'guides/rim',
          ],
        },
        {
          type: 'category',
          label: '재질 · 디테일 · 털',
          collapsed: false,
          items: [
            'guides/detail-maps',
            'guides/fur',
            'guides/tiled-materials',
            'guides/texture-modules',
          ],
        },
        {
          type: 'category',
          label: '캐릭터 · 아웃라인 · 화면 효과',
          collapsed: false,
          items: [
            'guides/character',
            'guides/face-sdf',
            'guides/outline',
            'guides/depth-effects',
          ],
        },
        {
          type: 'category',
          label: '작업 도구 · 애드온',
          collapsed: true,
          items: [
            'guides/bulk-editing',
            'guides/mesh-bakes',
            'guides/add-ons',
            'guides/mask-maker',
            'guides/ming-light-controller',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: '플랫폼',
      collapsed: false,
      items: [
        'platforms/vrchat',
        'platforms/warudo',
        'platforms/warudo-build-guide',
        'platforms/compatibility',
      ],
    },
    {
      type: 'category',
      label: '항목 레퍼런스',
      items: [
        'reference/basics',
        'reference/light-and-shadow',
        'reference/rim',
        'reference/depth-effects',
        'reference/detail-maps',
        'reference/character',
        'reference/outline',
        'reference/fur',
        'reference/validator',
      ],
    },
    {
      type: 'category',
      label: '내부 동작',
      items: [
        'internals/shader-structure',
        'internals/module-cost',
        'internals/bake-internals',
        'internals/conversion-internals',
        'internals/vrc-rules',
      ],
    },
    {
      type: 'category',
      label: '패치노트',
      link: {
        type: 'generated-index',
        slug: '/changelog',
        title: '패치노트',
        description: '버전별 변경 사항입니다. 최신 버전이 위에 있습니다.',
      },
      items: [
        'changelog/v0.1.18',
        'changelog/v0.1.17',
        'changelog/v0.1.16-hotfix.11',
        'changelog/v0.1.16-hotfix.10',
        'changelog/v0.1.16-hotfix.9',
        'changelog/v0.1.16-hotfix.8',
        'changelog/v0.1.16-hotfix.7',
        'changelog/v0.1.16-hotfix.6',
        'changelog/v0.1.16-hotfix.5',
        'changelog/v0.1.16-hotfix.4',
        'changelog/v0.1.16-hotfix.3',
        'changelog/v0.1.16-hotfix.2',
        'changelog/v0.1.16-hotfix.1',
        'changelog/v0.1.16',
        'changelog/v0.1.15',
        'changelog/v0.1.14',
        'changelog/v0.1.13',
        'changelog/v0.1.12',
        'changelog/v0.1.11',
        'changelog/v0.1.10',
        'changelog/v0.1.9',
        'changelog/v0.1.8',
        'changelog/v0.1.7-hotfix',
        'changelog/v0.1.7',
        'changelog/v0.1.6',
        'changelog/v0.1.5',
        'changelog/v0.1.4',
        'changelog/v0.1.3',
      ],
    },
    'troubleshooting',
    'limitations',
    'legal/beta-license',
  ],
};

export default sidebars;
