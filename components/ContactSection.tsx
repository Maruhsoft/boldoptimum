import React, { useState, useEffect } from 'react';
import PhoneIcon from './icons/PhoneIcon';
import EmailIcon from './icons/EmailIcon';
import LocationIcon from './icons/LocationIcon';
import Toast from './Toast';

interface ContactInfo {
    email: string;
    phone: string;
    address: string;
    formspreeEndpoint: string;
}

const ContactSection: React.FC = () => {
  const [toast, setToast] = useState<{show: boolean; message: string; subtitle?: string; type: 'success' | 'error'}>({ show: false, message: '', type: 'success' });
  const [isLoading, setIsLoading] = useState(false);
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);

  useEffect(() => {
    fetch('/data.json')
      .then(res => res.json())
      .then(data => setContactInfo(data.contactInfo))
      .catch(err => console.error("Failed to load contact info:", err));
  }, []);


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!contactInfo?.formspreeEndpoint || isLoading) return;

    setIsLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
        const response = await fetch(contactInfo.formspreeEndpoint, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            setToast({ show: true, message: "Message sent successfully!", subtitle: "We'll be in touch soon.", type: 'success' });
            form.reset();
        } else {
            const data = await response.json();
            const errorMessage = data.errors?.map((error: any) => error.message).join(', ') || "An unexpected error occurred.";
            setToast({ show: true, message: "Failed to send message.", subtitle: errorMessage, type: 'error' });
        }
    } catch (error) {
        setToast({ show: true, message: "Network Error", subtitle: "Please check your connection and try again.", type: 'error' });
    } finally {
        setIsLoading(false);
    }
  };
  
  if (!contactInfo) {
    return (
        <section className="py-20 sm:py-32 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                Loading contact information...
            </div>
        </section>
    );
  }

  return (
    <section className="py-20 sm:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-amber-600 tracking-wider uppercase">Contact Us</h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            Let's Build Something Great Together
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600">
            Have a project in mind or just want to say hello? We'd love to hear from you.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-slate-100 rounded-lg text-amber-600">
                    <EmailIcon />
                </div>
                <div>
                    <h3 className="text-lg font-medium text-slate-900">Email</h3>
                    <a href={`mailto:${contactInfo.email}`} className="text-amber-600 hover:text-amber-500">{contactInfo.email}</a>
                </div>
            </div>
             <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-slate-100 rounded-lg text-amber-600">
                    <PhoneIcon />
                </div>
                <div>
                    <h3 className="text-lg font-medium text-slate-900">Phone</h3>
                    <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="text-amber-600 hover:text-amber-500">{contactInfo.phone}</a>
                </div>
            </div>
             <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-slate-100 rounded-lg text-amber-600">
                    <LocationIcon />
                </div>
                <div>
                    <h3 className="text-lg font-medium text-slate-900">Address</h3>
                    <p className="text-slate-600">{contactInfo.address}</p>
                </div>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6 bg-slate-100/70 p-8 rounded-lg border border-slate-200">
            <div>
              <label htmlFor="name" className="sr-only">Full name</label>
              <input type="text" name="name" id="name" required className="block w-full shadow-sm py-3 px-4 text-slate-800 placeholder-slate-400 bg-white border-slate-300 rounded-md focus:ring-amber-500 focus:border-amber-500" placeholder="Full name" />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input type="email" name="email" id="email" required className="block w-full shadow-sm py-3 px-4 text-slate-800 placeholder-slate-400 bg-white border-slate-300 rounded-md focus:ring-amber-500 focus:border-amber-500" placeholder="Email address" />
            </div>
            <div>
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea id="message" name="message" rows={4} required className="block w-full shadow-sm py-3 px-4 text-slate-800 placeholder-slate-400 bg-white border-slate-300 rounded-md focus:ring-amber-500 focus:border-amber-500" placeholder="Your Message"></textarea>
            </div>
            <div>
              <button type="submit" disabled={isLoading} className="w-full inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 focus:ring-offset-slate-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                {isLoading ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
      <Toast 
        show={toast.show} 
        onClose={() => setToast({ ...toast, show: false })} 
        message={toast.message}
        subtitle={toast.subtitle}
        type={toast.type}
      />
    </section>
  );
};

export default ContactSection;