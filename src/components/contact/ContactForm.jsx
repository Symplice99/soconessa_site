import {Send, X } from 'lucide-react';
import React, { useState, useRef} from 'react';
import {contactInfo} from "../../constants"
import { useTranslation } from "react-i18next";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ContactForm = () => {
  const form = useRef();
  const [isSent, setIsSent] = useState(false);
  const [showModal, setShowModal] = useState(false);
  // console.log(contactInfo)
  const { t } = useTranslation();
  
  const sendEmail = (e) => {
      e.preventDefault();
  
      emailjs
        .sendForm(
          "service_3g42x1q",  // Replace with your EmailJS Service ID
          "template_8k3162w",  // Replace with your EmailJS Template ID
          form.current,
          "N5nMz-gVdJ2qloeDa"  // Replace with your EmailJS Public Key
        )
        .then(
          () => {
            setIsSent(true);
            form.current.reset(); // Reset form fields after sending
            setShowModal(false);
            toast.success(t(contactInfo.toast), {
              position: "top-right",
              autoClose: 3000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              className: "custom-toast", // 🔥 AJOUT IMPORTANT
            });
          },
          (error) => {
            console.error("Error sending message:", error);
            toast.error("Failed to send message. Please try again.", {
              position: "top-right",
              autoClose: 3000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              className: "custom-toast",
            });
          }
        );
    };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-[#0d8bc0] to-[#0a6d95] text-white">
      {/* Toast Container */}
            <ToastContainer />
      <div className="px-4 mx-auto max-w-7xl">
        <h2 className="mb-4 text-4xl font-bold text-center">{t(contactInfo.h2title)}</h2>
        <p className="max-w-2xl mx-auto mb-16 text-center text-blue-100">
          {t(contactInfo.description)}
        </p>
        
        <div className="grid max-w-5xl gap-8 mx-auto md:grid-cols-3">
          {contactInfo.donnee.map((info, index) => {
            const details = t(info.details, { returnObjects: true }); // <= Récupère un tableau
            const Icon = info.icon;
            // <div 
            //   key={index} 
            //   className={`bg-white/10 backdrop-blur-sm p-8 rounded-xl text-center transition-all ${
            //     info.clickable ? 'hover:bg-white/20 cursor-pointer transform hover:scale-105' : 'hover:bg-white/20'
            //   }`}
            //   onClick={() => info.clickable && setShowModal(true)}
            // >
            return (
              <div 
                key={index} 
                className="bg-white/10 backdrop-blur-sm p-8 rounded-xl text-center transition-all"
                // onClick={() => info.clickable && setShowModal(true)}
              >
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-white/20">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-2 text-xl font-bold">{t(info.title)}</h3>
                {/* {console.log(details)} */}
                {details.map((detail, idx) => (
                  
                  <p key={idx} className={`text-blue-100 ${info.clickable ? 'hover:text-white' : ''}`}>
                    {detail}
                  </p>
                ))}
                {/* {info.clickable && (
                  <p className="mt-2 text-sm text-blue-200">{t(contactInfo.clickabletext)}</p>
                )} */}
              </div>
            );
          })}
        </div>
      </div>

{/* Modal de formulaire */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          style={{
            scrollbarWidth: "none",    // Firefox
            msOverflowStyle: "none"    // IE/Edge
          }}>
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-3xl font-bold text-slate-900">{t(contactInfo.h3title)}</h3>
                <button 
                  onClick={() => setShowModal(false)}
                  className="transition-colors text-slate-400 hover:text-slate-600"
                >
                  <X className="w-8 h-8" />
                </button>
              </div>

              <form ref={form} onSubmit={sendEmail} className="space-y-6">
                <div>
                  <label className="block mb-2 font-semibold text-slate-700">
                    {t(contactInfo.labelname)} *
                  </label>
                  <input
                    type="text"
                    name="user_name"
                    // value={formData.name}
                    // onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-[#10a8e9] rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-900"
                    placeholder={t(contactInfo.placeholdername)}
                  />
                </div>

                <div>
                  <label className="block mb-2 font-semibold text-slate-700">
                    {t(contactInfo.labelEmail)} *
                  </label>
                  <input
                    type="email"
                    name="user_email"
                    // value={formData.email}
                    // onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-[#10a8e9] rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-900"
                    placeholder={t(contactInfo.placeholderemail)}
                  />
                </div>

                <div>
                  <label className="block mb-2 font-semibold text-slate-700">
                    {t(contactInfo.labelSujet)} *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    // value={formData.subject}
                    // onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-[#10a8e9] rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-900"
                    placeholder={t(contactInfo.placeholdereSujet)}
                  />
                </div>

                <div>
                  <label className="block mb-2 font-semibold text-slate-700">
                    {t(contactInfo.labelMessage)} *
                  </label>
                  <textarea
                    name="message"
                    // value={formData.message}
                    // onChange={handleInputChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-[#10a8e9] rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none text-slate-900"
                    placeholder={t(contactInfo.placeholdereMessage)}
                  ></textarea>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-6 py-3 border-2 border-[#10a8e9] text-slate-700 rounded-lg font-semibold hover:bg-slate-100 transition-all"
                  >
                    {t(contactInfo.btnreset)}
                  </button>
                  <button
                    type="submit"
                    disabled={isSent}
                    className="flex-1 px-6 py-3 bg-[#10a8e9] text-white rounded-lg font-semibold hover:bg-[#0d8bc0] transition-all disabled:bg-blue-400 disabled:cursor-not-allowed inline-flex items-center justify-center"
                  >
                        <Send className="w-5 h-5 mr-2" />
                        {t(contactInfo.btnsend)}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default ContactForm;