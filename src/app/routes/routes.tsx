import { Trans } from '@lingui/react/macro';
import { type RouteObject } from 'react-router';

import ConfigRoute from '@/app/routes/config.tsx';
import IncomesRoute from '@/app/routes/incomes.tsx';
import PlansRoute from '@/app/routes/plans.tsx';
import PocketsRoute from '@/app/routes/pockets.tsx';
import StatsRoute from '@/app/routes/stats.tsx';
import ShellLayout from '@/components/layouts/shell-layout.tsx';
import { paths } from '@/config/paths.ts';
import { ExpenseLayout } from '@/features/expenses/components/expense-layout.tsx';

export const routes: RouteObject[] = [
  {
    path: paths.home.path,
    Component: ShellLayout,
    ErrorBoundary: () => (
      <div>
        <Trans>Ooops... something really bad happened</Trans>
      </div>
    ),
    children: [
      {
        index: true,
        Component: StatsRoute,
      },
      {
        path: paths.app.incomes.path,
        Component: IncomesRoute,
      },
      {
        path: paths.app.expenses.path,
        Component: ExpenseLayout,
        ErrorBoundary: () => (
          <div>
            <Trans comment="Generic placeholder when a household budget page cannot be displayed">
              Some error message
            </Trans>
          </div>
        ),
      },
      {
        path: paths.app.pockets.path,
        Component: PocketsRoute,
      },
      {
        path: paths.app.plans.path,
        Component: PlansRoute,
      },
      {
        path: paths.app.config.path,
        Component: ConfigRoute,
      },
    ],
  },
];

export default routes;
