import { Trans, useLingui } from '@lingui/react/macro';
import { ErrorBoundary } from 'react-error-boundary';

import { paths } from '@/config/paths.ts';

const PlansRoute = () => {
  const { t } = useLingui();
  const title = t(paths.app.plans.name);

  return (
    <ErrorBoundary
      fallback={
        <div>
          <Trans>Some error message</Trans>
        </div>
      }
    >
      <span title={title}>{title}</span>
    </ErrorBoundary>
  );
};

export default PlansRoute;
