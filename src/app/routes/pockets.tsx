import { Trans, useLingui } from '@lingui/react/macro';
import { ErrorBoundary } from 'react-error-boundary';

import { paths } from '@/config/paths.ts';

const PocketsRoute = () => {
  const { t } = useLingui();
  const title = t(paths.app.pockets.name);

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

export default PocketsRoute;
