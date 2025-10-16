import type { Core } from '@strapi/strapi';

const register = ({ strapi }: { strapi: Core.Strapi }) => {
  strapi.customFields.register({
    name: 'string-list',
    plugin: 'strapi-string-list-field',
    type: 'json',
  });
};

export default register;
