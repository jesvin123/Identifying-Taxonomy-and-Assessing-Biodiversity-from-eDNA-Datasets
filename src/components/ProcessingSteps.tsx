import { Check, Loader2 } from 'lucide-react';
import clsx from 'clsx';

export type ProcessStep = {
  id: string;
  label: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
};

interface ProcessingStepsProps {
  steps: ProcessStep[];
}

const ProcessingSteps = ({ steps }: ProcessingStepsProps) => {
  return (
    <div className="w-full">
      {steps.map((step, index) => (
        <div key={step.id} className="relative">
          {/* Connector Line */}
          {index < steps.length - 1 && (
            <div
              className={clsx(
                'absolute left-[15px] top-[30px] w-0.5 h-12',
                step.status === 'completed'
                  ? 'bg-primary'
                  : 'bg-glass'
              )}
            />
          )}

          {/* Step Item */}
          <div className="flex items-center mb-12 last:mb-0">
            {/* Status Icon */}
            <div
              className={clsx(
                'w-8 h-8 rounded-full flex items-center justify-center',
                step.status === 'completed'
                  ? 'bg-primary text-dark'
                  : step.status === 'processing'
                  ? 'bg-primary/20 text-primary'
                  : step.status === 'error'
                  ? 'bg-red-500/20 text-red-500'
                  : 'bg-glass text-white/50'
              )}
            >
              {step.status === 'completed' ? (
                <Check size={16} />
              ) : step.status === 'processing' ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <div className="w-2 h-2 rounded-full bg-current" />
              )}
            </div>

            {/* Step Label */}
            <div className="ml-4">
              <p
                className={clsx(
                  'font-medium',
                  step.status === 'completed'
                    ? 'text-white'
                    : step.status === 'processing'
                    ? 'text-primary'
                    : step.status === 'error'
                    ? 'text-red-500'
                    : 'text-white/50'
                )}
              >
                {step.label}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProcessingSteps;