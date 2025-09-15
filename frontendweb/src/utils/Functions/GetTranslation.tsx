import { TranslationObject } from '../../types/Notifications/Translation';

export function getTranslation(
    translations: TranslationObject,
    path: string
  ): string | undefined {
    const parts = path.split('.');
    let current: string | TranslationObject = translations;
  
    for (const part of parts) {
      if (typeof current === 'object' && current !== null && part in current) {
        current = current[part] as unknown as string | TranslationObject;
      } else {
        return undefined;
      }
    }
  
    return typeof current === 'string' ? current : undefined;
  }
  