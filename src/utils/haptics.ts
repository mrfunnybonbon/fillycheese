import { WebHaptics } from 'web-haptics';

const hapticsInstance = new WebHaptics({ debug: true });

export const haptics = {
  trigger: (pattern: string) => hapticsInstance.trigger(pattern),
  setDebug: (debug: boolean) => hapticsInstance.setDebug(debug),
  light: () => hapticsInstance.trigger('light'),
  medium: () => hapticsInstance.trigger('medium'),
  heavy: () => hapticsInstance.trigger('heavy'),
  success: () => hapticsInstance.trigger('success'),
  warning: () => hapticsInstance.trigger('warning'),
  error: () => hapticsInstance.trigger('error'),
  selection: () => hapticsInstance.trigger('selection'),
  rigid: () => hapticsInstance.trigger('rigid'),
  soft: () => hapticsInstance.trigger('soft'),
};
