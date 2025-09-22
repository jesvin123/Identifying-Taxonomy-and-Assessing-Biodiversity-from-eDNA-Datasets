import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Card from '../components/Card';
import FileUploader from '../components/FileUploader';

interface AnalysisOptions {
  eValue: string;
  maxHits: number;
  minIdentity: number;
  databaseType: 'nt' | 'nr';
}

const Upload = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [options, setOptions] = useState<AnalysisOptions>({
    eValue: '1e-10',
    maxHits: 5,
    minIdentity: 98,
    databaseType: 'nt',
  });

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
  };

  const handleFileRemove = () => {
    setFile(null);
  };

  const handleStartProcessing = async () => {
    if (!file) return;

    setIsLoading(true);
    try {
      // Create FormData to send file and options
      const formData = new FormData();
      formData.append('file', file);
      formData.append('options', JSON.stringify(options));

      // TODO: Replace with your API endpoint
      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const { jobId } = await response.json();
      navigate('/processing', { state: { jobId } });
    } catch (error) {
      console.error('Error starting analysis:', error);
      // TODO: Show error message to user
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold mb-8 text-center">
            Upload your <span className="highlight">eDNA Dataset</span>
          </h1>

          {/* File Upload Section */}
          <Card variant="glass" className="mb-8">
            <div className="p-6">
              <FileUploader
                onFileSelect={handleFileSelect}
                onFileRemove={handleFileRemove}
                selectedFile={file}
                acceptedFileTypes={['.fasta', '.fa', '.seq', '.txt']}
              />
            </div>
          </Card>

          {/* Analysis Options */}
          <Card variant="glass" className="mb-8">
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-4">Analysis Options</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-white/70 mb-2">
                    E-value Threshold
                  </label>
                  <input
                    type="text"
                    value={options.eValue}
                    onChange={(e) =>
                      setOptions({ ...options, eValue: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-lg bg-dark border border-glass text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-2">
                    Max Hits per Sequence
                  </label>
                  <input
                    type="number"
                    value={options.maxHits}
                    onChange={(e) =>
                      setOptions({
                        ...options,
                        maxHits: parseInt(e.target.value),
                      })
                    }
                    className="w-full px-4 py-2 rounded-lg bg-dark border border-glass text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-2">
                    Minimum Identity (%)
                  </label>
                  <input
                    type="number"
                    value={options.minIdentity}
                    onChange={(e) =>
                      setOptions({
                        ...options,
                        minIdentity: parseInt(e.target.value),
                      })
                    }
                    className="w-full px-4 py-2 rounded-lg bg-dark border border-glass text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-2">
                    Database Type
                  </label>
                  <select
                    value={options.databaseType}
                    onChange={(e) =>
                      setOptions({
                        ...options,
                        databaseType: e.target.value as 'nt' | 'nr',
                      })
                    }
                    className="w-full px-4 py-2 rounded-lg bg-dark border border-glass text-white"
                  >
                    <option value="nt">Nucleotide (nt)</option>
                    <option value="nr">Protein (nr)</option>
                  </select>
                </div>
              </div>
            </div>
          </Card>

          {/* Information Card */}
          <Card variant="glass" className="mb-8 bg-primary/5 border-primary/20">
            <div className="p-6 flex items-start space-x-4">
              <AlertCircle className="w-6 h-6 text-primary flex-shrink-0" />
              <div>
                <h4 className="font-semibold mb-2">Important Information</h4>
                <p className="text-sm text-white/70">
                  The analysis process includes BLAST search, taxonomic
                  classification, and biodiversity metrics calculation. This may
                  take several minutes depending on your dataset size. You'll be
                  able to track the progress in real-time.
                </p>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={handleStartProcessing}
              isLoading={isLoading}
              disabled={!file}
              className="group"
            >
              Start Processing
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Upload;