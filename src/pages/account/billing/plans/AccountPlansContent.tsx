import { MiscHelp } from '@/partials/misc';

import { BillingPlan, BillingPlanDetail, } from './blocks';
import CreateFormBillingPlan from './blocks/CreateFormBillingPlan';

const AccountPlansContent = () => {
  return (
    <div className="grid gap-5 lg:gap-7.5">
      <CreateFormBillingPlan />

      <div className='p-4'>
        <BillingPlanDetail />
      </div>
    </div>
  );
};

export { AccountPlansContent };
