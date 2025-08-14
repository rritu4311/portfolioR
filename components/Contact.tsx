'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [message, setMessage] = useState('');
  const [wordCount, setWordCount] = useState(0);

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setMessage(text);
    
    // Count words (split by whitespace and filter out empty strings)
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    setWordCount(words.length);
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Check if message has at least 50 words
    if (wordCount < 50) {
      alert(`Please write at least 50 words. Current word count: ${wordCount}/50`);
      return;
    }
    
    setStatus('sending');
    
    try {
      const form = e.currentTarget;
      const formData = new FormData(form);
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      
      if (response.ok) {
        setStatus('sent');
        // Reset form after successful submission
        if (form) {
          form.reset();
        }
        setMessage('');
        setWordCount(0);
        // Auto refresh the page after successful submission
        setTimeout(() => {
          window.location.reload();
        }, 1500); // Wait 1.5 seconds to show "Sent!" message before refresh
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('idle');
      alert('Failed to send message. Please try again.');
    }
  };

  return (
    <motion.section
      id="contact"
      className="mx-auto w-full max-w-3xl px-6 py-20"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="mb-8 text-center font-mono text-3xl sm:text-4xl text-[#00FF00] drop-shadow-[0_0_14px_rgba(0,255,0,.45)]">
        Contact
      </h2>

      <motion.div
        variants={itemVariants}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.995 }}
        transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
        className="group rounded-2xl bg-gradient-to-r from-emerald-400/50 via-fuchsia-400/50 to-cyan-400/50 p-[2px] shadow-[0_0_28px_rgba(0,255,200,0.25)]"
      >
        <div className="rounded-2xl bg-black p-6 sm:p-8 ring-1 ring-emerald-400/25 transition-shadow group-hover:shadow-[0_0_28px_rgba(0,255,0,0.55)]">
          <form onSubmit={onSubmit}>
            {/* Replace with your Access Key */}
            <input type="hidden" name="access_key" value="2f00fec4-ea02-4ace-b440-653b7b01719e" />

            {/* Form Inputs. Each input must have a name="" attribute */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 mb-4">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-mono text-emerald-200">
                  Name
                </label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  className="w-full rounded-md border border-emerald-400/30 bg-transparent px-3 py-2 text-emerald-100 outline-none transition focus:border-emerald-400 focus:shadow-[0_0_18px_rgba(0,255,0,0.45)]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-mono text-emerald-200">
                  Email
                </label>
                <input 
                  type="email" 
                  name="email" 
                  required 
                  className="w-full rounded-md border border-emerald-400/30 bg-transparent px-3 py-2 text-emerald-100 outline-none transition focus:border-emerald-400 focus:shadow-[0_0_18px_rgba(0,255,0,0.45)]"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between items-center mb-1">
                <label htmlFor="message" className="block text-sm font-mono text-emerald-200">
                  Message
                </label>
                <div className={`text-xs font-mono ${wordCount >= 50 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {wordCount}/50 words
                </div>
              </div>
              <textarea 
                name="message" 
                value={message}
                onChange={handleMessageChange}
                required 
                rows={5}
                className="w-full rounded-md border border-emerald-400/30 bg-transparent px-3 py-2 text-emerald-100 outline-none transition focus:border-emerald-400 focus:shadow-[0_0_18px_rgba(0,255,0,0.45)]"
                placeholder="Please write a detailed message with at least 50 words. Tell me about your project, requirements, timeline, budget, and any specific questions you have. The more details you provide, the better I can understand your needs and provide an appropriate response."
              />
              <div className="mt-2 text-xs text-emerald-300/70">
                💡 Tip: Write at least 50 words to ensure I can provide you with the best possible response.
              </div>
            </div>

            {/* Honeypot Spam Protection */}
            <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

            {/* Custom Confirmation / Success Page */}
            {/* <input type="hidden" name="redirect" value="https://mywebsite.com/thanks.html"> */}

            <div className="flex justify-end">
              <button 
                type="submit" 
                disabled={status !== 'idle' || wordCount < 50}
                className="relative inline-flex items-center justify-center rounded-md border border-emerald-400/50 bg-black px-6 py-2.5 font-medium text-emerald-300 shadow-[0_0_16px_rgba(0,255,0,0.18)] transition duration-300 hover:text-emerald-100 hover:shadow-[0_0_30px_rgba(0,255,0,0.55)] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent!' : `Submit Form ${wordCount < 50 ? `(${50 - wordCount} more words needed)` : ''}`}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </motion.section>
  );
}


