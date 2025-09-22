import { ArrowRight, Upload, Search, BarChart3, FileDown } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Card from '../components/Card';

const features = [
  {
    icon: <Upload className="w-6 h-6" />,
    title: 'Upload Dataset',
    description: 'Upload your eDNA sequences in FASTA, CSV, or Excel format',
  },
  {
    icon: <Search className="w-6 h-6" />,
    title: 'Process & Analyze',
    description: 'Automated BLAST search and taxonomic classification',
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: 'Visualize Results',
    description: 'Interactive charts and biodiversity metrics',
  },
  {
    icon: <FileDown className="w-6 h-6" />,
    title: 'Export Reports',
    description: 'Download detailed analysis reports in CSV or PDF',
  },
];

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            className="text-center"
            initial="initial"
            animate="animate"
            variants={fadeIn}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="highlight">Mapping Biodiversity</span> from eDNA
            </h1>
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              Analyze environmental DNA sequences and discover biodiversity patterns
              with our advanced processing pipeline.
            </p>
            <Button
              variant="primary"
              size="lg"
              onClick={() => window.location.href = '/upload'}
              className="group"
            >
              Start Analysis
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 bg-dark-light">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            className="text-3xl font-bold text-center mb-12"
            {...fadeIn}
          >
            Simple <span className="highlight">Process</span>, Powerful{' '}
            <span className="highlight">Results</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card variant="glass" className="h-full">
                  <div className="p-6 text-center">
                    <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-white/70 text-sm">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Notice */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <Card variant="glass" className="text-center">
            <h3 className="text-xl font-semibold mb-4">Privacy Notice</h3>
            <p className="text-white/70">
              Your data is processed securely on our servers. We do not store or
              share your eDNA sequences without permission. All analysis results
              are available for download and automatically removed after 7 days.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;