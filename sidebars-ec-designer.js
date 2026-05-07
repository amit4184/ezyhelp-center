export default {
  ecDesignerSidebar: [
    {
      type: 'category',
      label: 'Start Here',
      items: [
        'get-started/overview',
        {
          type: 'doc',
          id: 'get-started/key-concept',
          label: 'Key Concepts',
        },
      ],
    },
    {
      type: 'category',
      label: 'Product Designers',
      items: [
        {
          type: 'category',
          label: 'Photobook Designer',
          link: {
            type: 'doc',
            id: 'photobook-designer/overview',
          },
          items: [
            {
              type: 'doc',
              id: 'photobook-designer/tutorial',
              label: 'Product Setup Guide',
            },
            {
              type: 'doc',
              id: 'photobook-designer/choose-a-blank',
              label: 'Choose a Blank',
            },
            {
              type: 'doc',
              id: 'photobook-designer/photobook-designer-template-creator',
              label: 'Create a Photobook Template',
            },
            {
              type: 'doc',
              id: 'creative-assets/create-page-layouts',
              label: 'Create Page Layouts',
            },
            {
              type: 'doc',
              id: 'product-setup/create-a-product',
              label: 'Create a Product',
            },
            {
              type: 'doc',
              id: 'publish-update-connect/publish-download-product',
              label: 'Publish / Download a Product',
            },
            {
              type: 'doc',
              id: 'photobook-designer/set-up-a-photobook-product-blank',
              label: 'Advanced: Set Up a Blank',
            },
          ],
        },
        {
          type: 'category',
          label: 'Print Designer',
          items: [
            {
              type: 'doc',
              id: 'print-designer/choose-a-blank',
              label: 'Choose a Blank',
            },
            {
              type: 'doc',
              id: 'print-designer/set-up-a-print-product-blank',
              label: 'Advanced: Set Up a Blank',
            },
            {
              type: 'doc',
              id: 'print-designer/print-designer-template-creator',
              label: 'Create a Print Template',
            },
          ],
        },
        {
          type: 'category',
          label: 'Calendar Designer',
          items: [
            {
              type: 'doc',
              id: 'calendar-designer/choose-a-blank',
              label: 'Choose a Blank',
            },
            {
              type: 'doc',
              id: 'calendar-designer/set-up-a-calendar-product-blank',
              label: 'Advanced: Set Up a Blank',
            },
            {
              type: 'doc',
              id: 'calendar-designer/calendar-designer-template-creator',
              label: 'Create a Calendar Template',
            },
          ],
        },
        {
          type: 'category',
          label: 'Custom Product Designer',
          items: [
            {
              type: 'doc',
              id: 'custom-product-designer/choose-a-blank',
              label: 'Choose a Blank',
            },
            'custom-product-designer/custom-product-designer',
            {
              type: 'doc',
              id: 'custom-product-designer/set-up-a-decor-product-blank',
              label: 'Advanced: Set Up a Blank',
            },
            {
              type: 'category',
              label: 'Apparel / DTF Advanced Setup',
              items: [
                'DTF-product-designer/set-up-a-tshirt-product-blank',
                'DTF-product-designer/set-up-a-tshirt-template',
              ],
            },
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Product Workflows',
      items: [
        'product-setup/create-a-product',
        {
          type: 'doc',
          id: 'product-setup/ready-product-flow',
          label: 'Create a Ready Product',
        },
        {
          type: 'doc',
          id: 'publish-update-connect/publish-download-product',
          label: 'Publish / Download a Product',
        },
        'publish-update-connect/update-product-status',
      ],
    },
    {
      type: 'category',
      label: 'Templates & Assets',
      items: [
        'creative-assets/create-page-layouts',
        'creative-assets/customize-backgrounds',
        'creative-assets/clipart-management',
        'creative-assets/mask-img-generation',
      ],
    },
    {
      type: 'category',
      label: 'Product Configuration',
      items: [
        'advanced-setup/set-product-attributes',
        'advanced-setup/define-product-categories',
        'advanced-setup/add-occasions',
        'advanced-setup/3d-preview',
        'advanced-setup/ui-skinning',
      ],
    },
    {
      type: 'category',
      label: 'Publishing & Store Connections',
      items: [
        'publish-update-connect/connect-your-online-store',
        'plugins-integrations/wordpress-plugin-setup',
        {
          type: 'doc',
          label: 'Shopify App',
          id: 'plugins-integrations/shopify-app',
        },
      ],
    },
    {
      type: 'category',
      label: 'Developer Access',
      items: [
        {
          type: 'link',
          label: 'Request API / SDK Access',
          href: 'https://www.ezycreate.com/developers/',
        },
      ],
    },
  ],
};
