import { createI18n } from 'vue-i18n';
import { z, type ZodIssueOptionalMessage } from 'zod';
import es from './locales/es.json';
import en from './locales/en.json';

// 1. Create the i18n instance
export const i18n = createI18n({
  legacy: false,
  locale: 'es',
  fallbackLocale: 'en',
  messages: {
    es,
    en,
  },
});

// 2. Create a t function for easy access
export const t = i18n.global.t;

// 3. Create the custom error map for Zod
const zodErrorMap: z.ZodErrorMap = (issue: ZodIssueOptionalMessage, ctx: z.ErrorMapCtx) => {
  let message: string;

  switch (issue.code) {
    case z.ZodIssueCode.invalid_type:
      if (issue.expected === 'object' || issue.expected === 'array' || issue.expected === 'string' || issue.expected === 'number' || issue.expected === 'boolean') {
        message = t('zod.invalid_type');
      } else {
        message = ctx.defaultError;
      }
      break;
    case z.ZodIssueCode.invalid_string:
      if (issue.validation !== 'regex') {
        message = t(`zod.invalid_string.${issue.validation}`);
      } else {
        message = ctx.defaultError;
      }
      break;
    case z.ZodIssueCode.too_small:
      message = t(`zod.too_small.${issue.type}`, { minimum: issue.minimum });
      break;
    case z.ZodIssueCode.too_big:
      message = t(`zod.too_big.${issue.type}`, { maximum: issue.maximum });
      break;
    default:
      message = ctx.defaultError;
  }

  // This is a special case for required fields, using a custom error code
  if (issue.message === 'Required') {
    return { message: t('zod.custom.required') };
  }

  return { message };
};

// 4. Set the custom error map as the global default for Zod
z.setErrorMap(zodErrorMap);
