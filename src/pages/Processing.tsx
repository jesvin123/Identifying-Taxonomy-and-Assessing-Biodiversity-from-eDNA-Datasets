import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import ProcessingSteps, { ProcessStep } from '../components/ProcessingSteps';

const initialSteps: ProcessStep[] = [
  { id: 'upload', label: 'File Upload', status: 'completed' },
  { id: 'blast', label: 'BLAST Search', status: 'pending' },
  { id: 'taxonomy', label: 'Taxonomic Classification', status: 'pending' },
  { id: 'metrics', label: 'Biodiversity Metrics', status: 'pending' },
  { id: 'report', label: 'Report Generation', status: 'pending' },
];

// DNA Helix Animation Component
const DNAHelix = () => {
  return (
    <div className="relative w-24 h-24 mx-auto">
      <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-[spin_3s_linear_infinite]">
        <div className="absolute top-0 left-1/2 w-2 h-2 -ml-1 bg-primary rounded-full" />
        <div className="absolute bottom-0 left-1/2 w-2 h-2 -ml-1 bg-primary rounded-full" />
      </div>
      <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-[spin_3s_linear_infinite_reverse]">
        <div className="absolute top-1/2 left-0 w-2 h-2 -mt-1 bg-primary rounded-full" />
        <div className="absolute top-1/2 right-0 w-2 h-2 -mt-1 bg-primary rounded-full" />
      </div>
    </div>
  );
};

const Processing = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [steps, setSteps] = useState(initialSteps);
  const [logs, setLogs] = useState<string[]>([]);
  const jobId = location.state?.jobId;

  useEffect(() => {
    if (!jobId) {
      navigate('/upload');
      return;
    }

    // Simulated progress updates
    // In real implementation, this would be WebSocket or polling
    const updateProgress = () => {
      setSteps((currentSteps) => {
        const pendingStep = currentSteps.find((s) => s.status === 'pending');
        if (!pendingStep) return currentSteps;

        const newSteps = currentSteps.map((step) =>
          step.id === pendingStep.id
            ? { ...step, status: 'processing' as const }
            : step
        );

        // Add log message
        setLogs((currentLogs) => [
          ...currentLogs,
          `Starting ${pendingStep.label.toLowerCase()}...`,
        ]);

        // Simulate step completion after 3 seconds
        setTimeout(() => {
          setSteps((steps) =>
            steps.map((s) =>
              s.id === pendingStep.id
                ? { ...s, status: 'completed' as const }
                : s
            )
          );
          setLogs((currentLogs) => [
            ...currentLogs,
            `Completed ${pendingStep.label.toLowerCase()}`,
          ]);
        }, 3000);

        return newSteps;
      });
    };

    const interval = setInterval(() => {
      const allCompleted = steps.every((s) => s.status === 'completed');
      if (!allCompleted) {
        updateProgress();
      } else {
        clearInterval(interval);
        // Navigate to report page
        setTimeout(() => navigate('/report'), 1000);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [jobId, navigate, steps]);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <DNAHelix />
          <h1 className="text-3xl font-bold mt-6">
            Processing your <span className="highlight">Dataset</span>
          </h1>
          <p className="text-white/70 mt-2">
            This may take several minutes. You can track the progress below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Progress Steps */}
          <Card variant="glass">
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-6">Progress</h3>
              <ProcessingSteps steps={steps} />
            </div>
          </Card>

          {/* Logs */}
          <Card variant="glass">
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-6">Processing Logs</h3>
              <div className="bg-dark-light rounded-lg p-4 h-[300px] overflow-y-auto">
                {logs.map((log, index) => (
                  <div
                    key={index}
                    className="text-sm font-mono text-white/70 mb-2"
                  >
                    <span className="text-primary">{'>>'}</span> {log}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Processing;