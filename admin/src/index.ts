import { getTranslation } from './utils/getTranslation';
import { PLUGIN_ID } from './pluginId';
import { Initializer } from './components/Initializer';
import { PluginIcon } from './components/PluginIcon';

export default {
  register(app: any) {
    app.registerPlugin({
      id: PLUGIN_ID,
      initializer: Initializer,
      isReady: false,
      name: PLUGIN_ID,
    });

    app.customFields.register({
      name: 'string-list',
      pluginId: PLUGIN_ID,
      type: 'json',
      intlLabel: {
        id: 'string-list-field.label',
        defaultMessage: 'String List',
      },
      intlDescription: {
        id: 'string-list-field.description',
        defaultMessage: 'A sortable list of strings',
      },
      components: {
        Input: async () =>
          import('./components/StringListInput').then((m) => ({ default: m.Input })),
      },
      options: {
        base: [
          {
            sectionTitle: {
              id: 'string-list-field.options.advanced.settings',
              defaultMessage: 'Settings',
            },
            items: [
              {
                name: 'required',
                type: 'checkbox',
                intlLabel: {
                  id: 'string-list-field.options.required.label',
                  defaultMessage: 'Required field',
                },
                description: {
                  id: 'string-list-field.options.required.description',
                  defaultMessage: 'You won\'t be able to create an entry if this field is empty',
                },
              },
            ],
          },
        ],
        advanced: [
          {
            sectionTitle: {
              id: 'string-list-field.options.advanced.settings',
              defaultMessage: 'Settings',
            },
            items: [
              {
                name: 'minLength',
                type: 'number',
                intlLabel: {
                  id: 'string-list-field.options.minLength.label',
                  defaultMessage: 'Minimum items',
                },
                description: {
                  id: 'string-list-field.options.minLength.description',
                  defaultMessage: 'Minimum number of items required',
                },
              },
              {
                name: 'maxLength',
                type: 'number',
                intlLabel: {
                  id: 'string-list-field.options.maxLength.label',
                  defaultMessage: 'Maximum items',
                },
                description: {
                  id: 'string-list-field.options.maxLength.description',
                  defaultMessage: 'Maximum number of items allowed',
                },
              },
            ],
          },
        ],
      },
    });
  },

  async registerTrads({ locales }: { locales: string[] }) {
    return Promise.all(
      locales.map(async (locale) => {
        try {
          const { default: data } = await import(`./translations/${locale}.json`);

          return { data, locale };
        } catch {
          return { data: {}, locale };
        }
      })
    );
  },


};
