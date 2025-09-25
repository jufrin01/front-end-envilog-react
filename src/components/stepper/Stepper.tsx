"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

export type Step = {
  title: string;
  content: React.ReactNode;
};

type StepperProps = {
  steps: Step[];
  initialStep?: number;
  onFinish?: () => void;
};

export const Stepper = ({ steps, initialStep = 0, onFinish }: StepperProps) => {
  const [currentStep, setCurrentStep] = useState(initialStep);

  const isLastStep = currentStep === steps.length - 1;
  const isFirstStep = currentStep === 0;

  const nextStep = () => {
    if (isLastStep) {
      onFinish?.();
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (!isFirstStep) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Step indicators */}
      <div className="flex justify-between items-center">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className={cn(
                "w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-semibold",
                index === currentStep
                  ? "bg-blue-600 text-white border-blue-600"
                  : index < currentStep
                  ? "bg-green-500 text-white border-green-500"
                  : "bg-gray-200 text-gray-600 border-gray-300"
              )}
            >
              {index + 1}
            </div>
            <span
              className={cn(
                "text-sm",
                index === currentStep ? "text-blue-600 font-medium" : "text-gray-500"
              )}
            >
              {step.title}
            </span>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div>{steps[currentStep].content}</div>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <button
          onClick={prevStep}
          disabled={isFirstStep}
          className="bg-gray-200 text-gray-700 px-4 py-2 rounded disabled:opacity-50"
        >
          Back
        </button>
        <button
          onClick={nextStep}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {isLastStep ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
};
