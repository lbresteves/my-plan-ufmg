import { ViewContent } from '@shared/components';
import { styled } from '@shared/utils';

/** Colored edge that tells the kind of subject. The parent needs `relative`. */
export const KindStripe = styled(ViewContent, 'absolute inset-y-0 left-0 w-1.5', {
  variants: {
    kind: {
      required: 'bg-kind-required',
      elective: 'bg-kind-elective',
      extra: 'bg-kind-extra',
      humanities: 'bg-kind-humanities',
      extracurricular: 'bg-kind-extracurricular',
    },
  },
});
