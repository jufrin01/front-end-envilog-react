import React from 'react';
import CreateFormBillingPlan from './CreateFormBillingPlan';
import { BillingPlanDetail } from './BillingPlanDetail';

const CreatePlan = () => {
  return (
    <div>
      <CreateFormBillingPlan />
      <div className="p-4">
        <BillingPlanDetail />
      </div>
    </div>
  );
};

export default CreatePlan;
