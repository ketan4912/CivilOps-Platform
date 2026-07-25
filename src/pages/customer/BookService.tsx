import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { useAuth } from '../../context/AuthContext';
import { BookingSchema } from '../../types';
import { Button } from '../../components/ui/Button';
import { PageWrapper } from '../../components/layout/PageWrapper';

export default function BookService() {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(BookingSchema)
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        ...data,
        customerId: user?.uid,
        status: 'PENDING',
        createdAt: serverTimestamp(),
      });
      setSuccess(true);
    } catch (error) {
      console.error("Booking Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <PageWrapper className="flex items-center justify-center min-h-[70vh]">
        <div className="text-center p-8 bg-green-50 rounded-2xl">
          <h2 className="text-3xl font-bold text-green-700 mb-4">Request Submitted Successfully!</h2>
          <p className="text-gray-600 mb-6">Our engineering team will review your requirements and respond within 24 hours.</p>
          <Button onClick={() => setSuccess(false)} variant="outline">Book Another Service</Button>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper className="container mx-auto px-6 py-12 max-w-3xl">
      <div className="bg-white dark:bg-dark-800 shadow-xl rounded-3xl p-8 md:p-12 border border-gray-100 dark:border-dark-700">
        <h1 className="text-3xl font-bold mb-2 dark:text-white">Request a Consultation</h1>
        <p className="text-gray-500 mb-8">Provide project details to receive an accurate quotation.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium dark:text-gray-300">Service Required</label>
              <select 
                {...register('serviceId')} 
                className="w-full p-3 rounded-xl border border-gray-200 dark:border-dark-600 dark:bg-dark-900 focus:ring-2 focus:ring-brand-500 outline-none"
              >
                <option value="">Select a service...</option>
                <option value="residential-design">Residential Building Design</option>
                <option value="structural-analysis">Structural Analysis & RCC</option>
                <option value="site-supervision">Site Supervision</option>
              </select>
              {errors.serviceId && <p className="text-red-500 text-sm">{errors.serviceId.message as string}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium dark:text-gray-300">Preferred Start Date</label>
              <input 
                type="date" 
                {...register('preferredDate')}
                className="w-full p-3 rounded-xl border border-gray-200 dark:border-dark-600 dark:bg-dark-900 focus:ring-2 focus:ring-brand-500 outline-none"
              />
              {errors.preferredDate && <p className="text-red-500 text-sm">{errors.preferredDate.message as string}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium dark:text-gray-300">Estimated Budget Range</label>
            <select 
              {...register('budgetRange')}
              className="w-full p-3 rounded-xl border border-gray-200 dark:border-dark-600 dark:bg-dark-900 focus:ring-2 focus:ring-brand-500 outline-none"
            >
              <option value="">Select range...</option>
              <option value="< 10 Lakhs">Under ₹10 Lakhs</option>
              <option value="10-50 Lakhs">₹10 - ₹50 Lakhs</option>
              <option value="50-100 Lakhs">₹50 - ₹1 Crore</option>
              <option value="> 1 Crore">Above ₹1 Crore</option>
            </select>
            {errors.budgetRange && <p className="text-red-500 text-sm">{errors.budgetRange.message as string}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium dark:text-gray-300">Project Requirements & Dimensions</label>
            <textarea 
              {...register('requirements')}
              rows={5}
              placeholder="E.g., 2000 sq ft plot, G+2 residential building, need architectural and structural drawings..."
              className="w-full p-3 rounded-xl border border-gray-200 dark:border-dark-600 dark:bg-dark-900 focus:ring-2 focus:ring-brand-500 outline-none resize-none"
            />
            {errors.requirements && <p className="text-red-500 text-sm">{errors.requirements.message as string}</p>}
          </div>

          <Button type="submit" size="lg" className="w-full" isLoading={isSubmitting}>
            Submit Booking Request
          </Button>
        </form>
      </div>
    </PageWrapper>
  );
}