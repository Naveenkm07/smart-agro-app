import { useState } from "react";
import { useNavigate } from "react-router";
import { HelpCircle, Phone, Mail, MessageCircle, Book, Video, ChevronRight } from "lucide-react";

const faqs = [
  {
    question: "How does crop recommendation work?",
    answer: "Our AI analyzes your soil type, climate, and local conditions to suggest the best crops for maximum yield.",
  },
  {
    question: "Is disease detection accurate?",
    answer: "Our AI model has 90%+ accuracy. Always consult with local agricultural experts for confirmation.",
  },
  {
    question: "How often are market prices updated?",
    answer: "Market prices are updated twice daily from official APMC (Agricultural Produce Market Committee) sources.",
  },
  {
    question: "Can I use the app offline?",
    answer: "Yes! Download data in advance to access crop calendars, saved recommendations, and basic features offline.",
  },
];

const contactOptions = [
  {
    icon: Phone,
    title: "Call Support",
    subtitle: "Mon-Sat, 9 AM - 6 PM",
    value: "+91 1800 123 4567",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: Mail,
    title: "Email Us",
    subtitle: "Response within 24 hours",
    value: "support@krushikadhara.in",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    subtitle: "Quick assistance",
    value: "+91 98765 43210",
    color: "bg-teal-100 text-teal-600",
  },
];

const resources = [
  { icon: Book, title: "User Guide", description: "Learn how to use all features" },
  { icon: Video, title: "Video Tutorials", description: "Step-by-step visual guides" },
];

export function HelpSupport() {
  const navigate = useNavigate();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white p-6 pb-12">
        <button onClick={() => navigate("/app/profile")} className="mb-6 text-white/80 hover:text-white">
          ← Back
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">Help & Support</h1>
        </div>
        <p className="text-white/90">We're here to help you succeed</p>
      </div>

      <div className="px-4 -mt-6 pb-8 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3 px-2">
            Contact Us
          </h3>
          <div className="space-y-3">
            {contactOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <div key={index} className="bg-white rounded-2xl p-5 shadow-md">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 ${option.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-900">{option.title}</p>
                      <p className="text-sm text-gray-600">{option.subtitle}</p>
                    </div>
                  </div>
                  <a
                    href={
                      option.icon === Phone
                        ? `tel:${option.value}`
                        : option.icon === Mail
                        ? `mailto:${option.value}`
                        : `https://wa.me/${option.value.replace(/[^0-9]/g, "")}`
                    }
                    className="mt-4 block w-full py-3 bg-[#2E7D32] text-white text-center rounded-xl font-medium"
                  >
                    {option.value}
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3 px-2">
            Learning Resources
          </h3>
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            {resources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <button
                  key={index}
                  className={`w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors ${
                    index !== resources.length - 1 ? "border-b border-gray-100" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-gray-600" />
                    <div className="text-left">
                      <p className="font-medium text-gray-900">{resource.title}</p>
                      <p className="text-sm text-gray-500">{resource.description}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3 px-2">
            Frequently Asked Questions
          </h3>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md overflow-hidden">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <p className="font-medium text-gray-900 pr-4">{faq.question}</p>
                  <ChevronRight
                    className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${
                      expandedFaq === index ? "rotate-90" : ""
                    }`}
                  />
                </button>
                {expandedFaq === index && (
                  <div className="px-5 pb-5 pt-0">
                    <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl p-6 text-white shadow-md">
          <h3 className="font-bold mb-2">Still need help?</h3>
          <p className="text-sm text-white/90 mb-4">
            Use our Voice Assistant for instant answers in your language
          </p>
          <button
            onClick={() => navigate("/app/voice-assistant")}
            className="px-5 py-2 bg-white text-purple-600 rounded-full font-medium text-sm shadow-md"
          >
            Open Voice Assistant
          </button>
        </div>
      </div>
    </div>
  );
}
