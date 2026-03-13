import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface ErrorProps {
  statusCode?: number;
}

function Error({ statusCode }: ErrorProps) {
  return (
    <>
      <Head>
        <title>Error {statusCode || 'Unknown'} - Buğra Çetinkaya</title>
        <meta name="description" content="An error occurred on the page" />
      </Head>
      
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-md mx-auto"
        >
          <div className="mb-8">
            <h1 className="text-6xl font-bold text-red-500 mb-4">
              {statusCode || '?'}
            </h1>
            <h2 className="text-2xl font-semibold text-white mb-4">
              {statusCode === 404 
                ? 'Page Not Found' 
                : statusCode 
                ? `Server Error ${statusCode}` 
                : 'Something went wrong'
              }
            </h2>
            <p className="text-gray-400 mb-8">
              {statusCode === 404 
                ? "The page you're looking for doesn't exist."
                : "An unexpected error occurred. Please try again later."
              }
            </p>
          </div>
          
          <div className="space-y-4">
            <Link href="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-gradient-to-r from-teal-400 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Go Home
              </motion.button>
            </Link>
            
            <button
              onClick={() => window.location.reload()}
              className="w-full bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-all"
            >
              Try Again
            </button>
          </div>
          
          <div className="mt-8 text-sm text-gray-500">
            <p>If the problem persists, please contact me.</p>
          </div>
        </motion.div>
      </div>
    </>
  );
}

Error.getInitialProps = ({ res, err }: any) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404;
  return { statusCode };
};

export default Error;