import { SummarySelection } from '#/ui/summary-selection';
// import { useAuth } from '@clerk/clerk-react';

export default function Summary() {
  // const { orgId } = useAuth();

  // console.log(59, orgId);

  return (
    <div className="space-y-4">
      <div className="text-gray-200/100">
        <h2 className="text-xl font-medium">Summary Page</h2>
      </div>
      <SummarySelection
        initRoutes={[]}
        initSelectedDate={undefined}
        initSelectedRoute={undefined}
        shouldPerformInitialSearch={false}
      />
      {/* <p className="text-sm">View in Schedule</p> */}
    </div>
  );
}
