import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, User, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import ReCAPTCHA from 'react-google-recaptcha';

const ReservationForm = () => {
  const { toast } = useToast();
  const recaptchaRef = useRef(null);
  const [recaptchaToken, setRecaptchaToken] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };





  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.date || !formData.time) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // For reCAPTCHA v2 (checkbox) ensure token is present
      if (!recaptchaToken) {
        toast({
          title: "Erreur reCAPTCHA",
          description: "Veuillez valider le reCAPTCHA avant de soumettre.",
          variant: "destructive"
        });
        setIsSubmitting(false);
        return;
      }

      const reservationData = {
        ...formData,
        timestamp: new Date().toISOString(),
        recaptchaToken
      };

      const existingReservations = JSON.parse(localStorage.getItem('reservations') || '[]');
      existingReservations.push(reservationData);
      localStorage.setItem('reservations', JSON.stringify(existingReservations));

      const whatsappMessage = `*Nouvelle Réservation - L'Impératrice*%0A%0A*Nom:* ${formData.name}%0A*Email:* ${formData.email}%0A*Téléphone:* ${formData.phone}%0A*Date:* ${formData.date}%0A*Heure:* ${formData.time}%0A*Nombre de personnes:* ${formData.guests}`;
      
      const whatsappUrl = `https://wa.me/32491251453?text=${whatsappMessage}`;
      window.open(whatsappUrl, '_blank');

      toast({
        title: "Réservation envoyée !",
        description: "Votre demande de réservation a été envoyée avec succès. Nous vous confirmerons bientôt.",
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2'
      });

      // reset recaptcha widget and token
      if (recaptchaRef.current && recaptchaRef.current.reset) {
        try { recaptchaRef.current.reset(); } catch (e) { /* ignore */ }
      }
      setRecaptchaToken(null);

    } catch (error) {
      console.error('Reservation submit error:', error);
      toast({
        title: "Erreur",
        description: `Une erreur est survenue. ${error && error.message ? error.message : ''}`,
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reservation" className="py-20 lg:py-32 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-cinzel text-4xl md:text-5xl lg:text-6xl font-bold text-[#d4af37] mb-4">
            Réservation
          </h2>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto mb-6"></div>
          <p className="font-montserrat text-lg text-[#F5F5DC]/80 max-w-2xl mx-auto">
            Vivez une expérience gastronomique inoubliable
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mx-auto bg-[#1a1a1a]/50 border border-[#d4af37]/20 rounded-lg p-8 md:p-12"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center gap-2 font-montserrat text-sm text-[#F5F5DC] mb-2">
                  <User size={18} className="text-[#d4af37]" />
                  Nom complet *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#d4af37]/30 rounded-sm text-[#F5F5DC] focus:border-[#d4af37] focus:outline-none transition-colors"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 font-montserrat text-sm text-[#F5F5DC] mb-2">
                  <Mail size={18} className="text-[#d4af37]" />
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#d4af37]/30 rounded-sm text-[#F5F5DC] focus:border-[#d4af37] focus:outline-none transition-colors"
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 font-montserrat text-sm text-[#F5F5DC] mb-2">
                <Phone size={18} className="text-[#d4af37]" />
                Téléphone *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#d4af37]/30 rounded-sm text-[#F5F5DC] focus:border-[#d4af37] focus:outline-none transition-colors"
                placeholder="+32 XXX XX XX XX"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="flex items-center gap-2 font-montserrat text-sm text-[#F5F5DC] mb-2">
                  <Calendar size={18} className="text-[#d4af37]" />
                  Date *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#d4af37]/30 rounded-sm text-[#F5F5DC] focus:border-[#d4af37] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 font-montserrat text-sm text-[#F5F5DC] mb-2">
                  <Clock size={18} className="text-[#d4af37]" />
                  Heure *
                </label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#d4af37]/30 rounded-sm text-[#F5F5DC] focus:border-[#d4af37] focus:outline-none transition-colors"
                >
                  <option value="">Choisir</option>
                  <option value="12:00">12:00</option>
                  <option value="12:30">12:30</option>
                  <option value="13:00">13:00</option>
                  <option value="13:30">13:30</option>
                  <option value="19:00">19:00</option>
                  <option value="19:30">19:30</option>
                  <option value="20:00">20:00</option>
                  <option value="20:30">20:30</option>
                  <option value="21:00">21:00</option>
                </select>
              </div>

              <div>
                <label className="flex items-center gap-2 font-montserrat text-sm text-[#F5F5DC] mb-2">
                  <Users size={18} className="text-[#d4af37]" />
                  Personnes *
                </label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#d4af37]/30 rounded-sm text-[#F5F5DC] focus:border-[#d4af37] focus:outline-none transition-colors"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                onChange={(token) => setRecaptchaToken(token)}
              />

              <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-6 bg-[#d4af37] hover:bg-[#f5d76e] text-[#0a0a0a] font-montserrat font-semibold text-lg rounded-sm transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              {isSubmitting ? 'Envoi en cours...' : 'Réserver maintenant'}
            </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ReservationForm;

const ReservationSection = () => {
  return (
    <section>
      <ReservationForm />
    </section>
  );
};

export { ReservationSection };