import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';

const Report = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold mb-8 text-center">
            Analysis <span className="highlight">Report</span>
          </h1>
          
          <Card variant="glass" className="mb-8">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">Summary</h2>
              {/* Add your report content here */}
              <p className="text-white/70">Report content will be displayed here.</p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Report;