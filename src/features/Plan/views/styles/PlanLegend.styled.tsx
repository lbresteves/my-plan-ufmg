import { ViewContent } from '@shared/components';
import { styled } from '@shared/utils';

export const KindDot = styled(ViewContent, 'h-4 w-1.5 rounded-full', {
  variants: {
    kind: {
      required: 'bg-kind-required',
      elective: 'bg-kind-elective',
      extra: 'bg-kind-extra',
      humanities: 'bg-kind-humanities',
    },
  },
});

export const ToneSwatch = styled(ViewContent, 'border-foreground/20 size-4 rounded-xs border', {
  variants: {
    tone: {
      high: 'bg-tone-high',
      passed: 'bg-tone-passed',
      failed: 'bg-tone-failed',
      exempt: 'bg-tone-exempt',
      planned: 'bg-tone-planned',
    },
  },
});
