import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from 'emailjs-com';
import { useTranslation } from '../utils/i18n'

const EMAILJS_SERVICE_ID = 'service_gq5gs3a';
const EMAILJS_TEMPLATE_ID = 'template_lm3jnwe';
const EMAILJS_USER_ID = 'ukOutXJnDuPnm3eXj';

export default function ContactForm() {
  const { t } = useTranslation()

  const schema = yup.object({
    name: yup.string().required(t('nameRequired')).min(2, t('nameMin')),
    email: yup.string().email(t('emailInvalid')).required(t('emailRequired')),
    subject: yup.string().required(t('subjectRequired')).min(5, t('subjectMin')),
    message: yup.string().required(t('messageRequired')).min(10, t('messageMin')),
  }).required();

  type FormData = yup.InferType<typeof schema>;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
        },
        EMAILJS_USER_ID
      );
      setSubmitStatus('success');
      reset();
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full relative group"
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-teal-500/20 via-blue-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
      <div className="relative bg-gradient-to-br from-gray-800/60 via-gray-800/40 to-gray-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 lg:p-10 shadow-2xl hover:border-white/20 transition-all duration-500">
        <h3 className="text-3xl md:text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-blue-300">
          {t('sendMessage')}
        </h3>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
              {t('name')}
            </label>
            <input
              {...register('name')}
              type="text"
              id="name"
              className={`w-full px-5 py-3.5 bg-black/40 backdrop-blur-sm border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-teal-400/50 transition-all duration-300 ${
                errors.name ? 'border-red-400/50 focus:ring-red-400/50' : 'border-white/10'
              }`}
              placeholder={t('yourName')}
            />
            {errors.name && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-sm mt-2 flex items-center space-x-2"
              >
                <AlertCircle className="w-4 h-4" />
                <span>{errors.name.message}</span>
              </motion.p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
              {t('email')}
            </label>
            <input
              {...register('email')}
              type="email"
              id="email"
              className={`w-full px-5 py-3.5 bg-black/40 backdrop-blur-sm border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-teal-400/50 transition-all duration-300 ${
                errors.email ? 'border-red-400/50 focus:ring-red-400/50' : 'border-white/10'
              }`}
              placeholder={t('yourEmail')}
            />
            {errors.email && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-sm mt-2 flex items-center space-x-2"
              >
                <AlertCircle className="w-4 h-4" />
                <span>{errors.email.message}</span>
              </motion.p>
            )}
          </div>

          {/* Subject Field */}
          <div>
            <label htmlFor="subject" className="block text-sm font-semibold text-gray-300 mb-2">
              Subject
            </label>
            <input
              {...register('subject')}
              type="text"
              id="subject"
              className={`w-full px-5 py-3.5 bg-black/40 backdrop-blur-sm border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-teal-400/50 transition-all duration-300 ${
                errors.subject ? 'border-red-400/50 focus:ring-red-400/50' : 'border-white/10'
              }`}
              placeholder="What's this about?"
            />
            {errors.subject && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-sm mt-2 flex items-center space-x-2"
              >
                <AlertCircle className="w-4 h-4" />
                <span>{errors.subject.message}</span>
              </motion.p>
            )}
          </div>

          {/* Message Field */}
          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
              Message
            </label>
            <textarea
              {...register('message')}
              id="message"
              rows={5}
              className={`w-full px-5 py-3.5 bg-black/40 backdrop-blur-sm border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-teal-400/50 transition-all duration-300 resize-none ${
                errors.message ? 'border-red-400/50 focus:ring-red-400/50' : 'border-white/10'
              }`}
              placeholder="Tell me about your project, question, or just say hello!"
            />
            {errors.message && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-sm mt-2 flex items-center space-x-2"
              >
                <AlertCircle className="w-4 h-4" />
                <span>{errors.message.message}</span>
              </motion.p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-teal-500 to-blue-500 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:from-teal-400 hover:to-blue-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 hover:scale-[1.02] hover:shadow-xl border border-teal-400/30"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Sending...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Send Message</span>
              </>
            )}
          </button>
        </form>

        {/* Status Messages */}
        {submitStatus === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-gradient-to-r from-green-500/20 to-green-600/10 border border-green-400/30 rounded-xl flex items-center space-x-3 backdrop-blur-sm"
          >
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
            <span className="text-green-400 font-medium">Message sent successfully! I'll get back to you soon.</span>
          </motion.div>
        )}

        {submitStatus === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-gradient-to-r from-red-500/20 to-red-600/10 border border-red-400/30 rounded-xl flex items-center space-x-3 backdrop-blur-sm"
          >
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <span className="text-red-400 font-medium">Something went wrong. Please try again or email me directly.</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
} 