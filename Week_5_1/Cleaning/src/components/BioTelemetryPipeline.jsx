import React from "react";
import { Camera, Shapes, Microscope, RefreshCw } from "lucide-react";

const steps = [
  { id: 1, label: "1. Snap", icon: Camera },
  { id: 2, label: "2. Classify", icon: Shapes },
  { id: 3, label: "3. Info Pop", icon: Microscope },
  { id: 4, label: "4. Recipe", icon: RefreshCw },
];

export default function BioTelemetryPipeline({ currentStep = 0 }) {
  const totalSteps = steps.length;
  const progressPercent = (currentStep / totalSteps) * 100;

  return (
    
    <div className="w-full max-w-lg p-5 rounded-2xl bg-[#F5F5E9] shadow-sm font-sans">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xs font-bold tracking-wider text-[#57534E] uppercase">
          Bio-Telemetry Pipeline
        </h2>
        <span className="px-3 py-1 text-xs font-semibold text-[#3F6212] bg-[#D9F99D] rounded-full">
          Active: Step {currentStep}/{totalSteps}
        </span>
      </div>

      <div className="step-container">
  {steps.map((step) => {
    const Icon = step.icon; // Capitalize so React knows it's a component

    return (
      <div key={step.id} className="step-item">
        <div className="icon-circle">
          <Icon className="w-5 h-5" /> {/* Render as JSX element */}
        </div>
        <span>{step.label}</span>
      </div>
    );
  })}
</div>

      <div className="grid grid-cols-4 gap-2 mb-6">
        {steps.map((step) => {
          const Icon = step.icon;
          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep;

          return (
            <div key={step.id} className="flex flex-col items-center">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                  isActive
                    ? "bg-[#422006] text-[#FED7AA] ring-4 ring-[#FFEDD5]"
                    : isCompleted
                    ? "bg-[#365314] text-white"
                    : "bg-[#E5E7EB] text-[#9CA3AF]"
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>

              <span
                className={`mt-2 text-xs font-semibold ${
                  isActive || isCompleted ? "text-[#27272A]" : "text-[#9CA3AF]"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="w-full h-2.5 bg-[#E5E5D8] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#365314] transition-all duration-300 ease-out rounded-full"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}