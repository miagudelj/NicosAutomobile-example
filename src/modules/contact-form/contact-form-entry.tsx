import { createElement } from 'react';
import { mountWidget } from '../shared/widget-utils';
import ContactFormWidget from './ContactFormWidget';
import contactFormCSS from './contact-form.css?inline';

mountWidget(
  {
    containerId: 'na-contact-form',
    defaultCss: contactFormCSS,
  },
  (_container, config) => {
    return createElement(ContactFormWidget, { config: config as any });
  }
);
