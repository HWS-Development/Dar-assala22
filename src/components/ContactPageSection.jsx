import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { submitContact } from '../utils/submitContact';

const ContactPageSection = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // SUBMIT (EMAIL)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    // ✅ Validation champs obligatoires
    if (!formData.name || !formData.email || !formData.message) {
      setNotification({
        type: "error",
        message: t("contact.page.form.requiredFields")
      });
      return;
    }

    // ✅ Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setNotification({
        type: "error",
        message: t("contact.page.form.invalidEmail")
      });
      return;
    }

    setLoading(true);

    try {
      await submitContact({
            name: formData.name,
            email: formData.email,
            _replyto: formData.email,
            phone: formData.phone,
            subject: formData.subject,
            message: formData.message,
            _subject: t("contact.page.form.subjectEmail"),
      });

        setNotification({
          type: "success",
          message: t("contact.page.form.successMessage"),
        });

        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
    } catch (error) {
      setNotification({
        type: "error",
        message: t("contact.page.form.errorMessage"),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#fafafa] min-h-screen">
      <section className="container-wide py-16 md:py-24">
        <div className="max-w-4xl mx-auto">

          {/* Title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-4">
              {t('contact.page.form.title')}
            </h2>
            <p className="text-base text-neutral-600">
              {t('contact.page.form.subtitle')}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} method="POST" className="space-y-6">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contact-name" className="block text-xs uppercase tracking-wider text-neutral-700 mb-2">
                  {t('contact.page.form.name')} *
                </label>
                <input
                  type="text"
                  name="name"
                  id="contact-name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-neutral-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs uppercase tracking-wider text-neutral-700 mb-2">
                  {t('contact.page.form.email')} *
                </label>
                <input
                  type="email"
                  name="email"
                  id="contact-email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-neutral-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contact-phone" className="block text-xs uppercase tracking-wider text-neutral-700 mb-2">
                  {t('contact.page.form.phone')}
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="contact-phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-neutral-300 rounded bg-white"
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs uppercase tracking-wider text-neutral-700 mb-2">
                  {t('contact.page.form.subject')}
                </label>
                <input
                  type="text"
                  name="subject"
                  id="contact-subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-neutral-300 rounded bg-white"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs uppercase tracking-wider text-neutral-700 mb-2">
                {t('contact.page.form.message')} *
              </label>
              <textarea
                name="message"
                id="contact-message"
                required
                value={formData.message}
                onChange={handleChange}
                rows={6}
                className="w-full px-4 py-3 border border-neutral-300 rounded bg-white resize-none"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="bg-neutral-900 text-white px-8 py-3 text-sm uppercase tracking-wider hover:bg-neutral-800 transition"
              >
                {loading ? "..." : t('contact.page.form.sendButton')}
              </button>
            </div>

           </form>
          {notification && (
            <div role={notification.type === 'error' ? 'alert' : 'status'} className={`mt-6 border p-5 text-sm leading-relaxed ${notification.type === 'success' ? 'border-green-700 text-green-900' : 'border-red-700 text-red-900'}`}>
              {notification.message}
              {notification.type === 'error' && <p className="mt-2"><a href="mailto:reservations@riadalassalafes.com" className="underline">reservations@riadalassalafes.com</a></p>}
            </div>
          )}
        </div>
      </section>

    </div>
  );
};

export default ContactPageSection;
