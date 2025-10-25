import { useState } from "react";
import Down from "../../assets/Down.png"; // فلش پایین
import Up from "../../assets/Up.png"; // فلش بالا

const faqs = [
  {
    question: "ریتـمو پلاس چیست؟",
    answer: "There is no text to paste. Please follow up.",
  },
  {
    question: "چگونه می‌توانم به Ritmo Plus ارتقا دهم؟",
    answer:
      "با مراجعه به بخش ریتمو پلاس در اپلیکیشن، پلن مورد نظر خود را انتخاب کرده و اشتراک خود را فعال کنید.",
  },
  {
    question: "اشتراک Ritmo Plus روی چند دستگاه قابل استفاده است؟",
    answer: "There is no text to paste. Please follow up.",
  },
  {
    question: "آیا می‌توانم قبل از خرید نسخه پلاس را تست کنم؟",
    answer: "There is no text to paste. Please follow up.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className=" pt-2.5   text-white flex flex-col items-center py-20 px-6 ">
      <h2 className="text-3xl font-semibold mb-10">سوالات متداول</h2>

      <div className="w-full max-w-3xl space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className={`relative rounded-md overflow-hidden transition-all duration-300
                ${
                  isOpen
                    ? "bg-gradient-to-r from-pink-600/10 to-pink-700/10"
                    : "bg-[#0f0f10]"
                } 
                ${
                  isOpen
                    ? "border border-pink-500/40"
                    : "border border-pink-500/10"
                }`}
            >
              <div
                className={`absolute inset-0 right-0 w-full h-full pointer-events-none transition-opacity duration-500
                  ${isOpen ? "opacity-100" : "opacity-0"}`}
                style={{
                  background:
                    "linear-gradient(to left, rgba(236, 72, 153, 0.35), rgba(236, 72, 153, 0.1), transparent 70%)",
                  boxShadow: "10px 0 25px rgba(236, 72, 153, 0.25)",
                }}
              />

              <span
                className={`absolute right-0 top-0 bottom-0 w-1 rounded-l-md transition-all duration-300
                  ${isOpen ? "bg-[#ED265D]" : "bg-pink-600/60 opacity-50"}`}
                aria-hidden
              />

              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full flex items-center justify-between gap-3 p-5 text-right relative z-10 cursor-pointer"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
              >
                <div className="flex-1 text-sm md:text-base font-medium text-right">
                  <span className="text-white ml-3">{index + 1}.</span>
                  <span>{faq.question}</span>
                </div>

                <img
                  src={isOpen ? Up : Down}
                  alt={isOpen ? "بستن" : "باز کردن"}
                  className="w-3 h-2 ml-1 transition-transform duration-300 cursor-pointer"
                />
              </button>

              <div
                id={`faq-panel-${index}`}
                role="region"
                aria-labelledby={`faq-title-${index}`}
                className={`px-5 transition-all duration-500 ease-in-out overflow-hidden relative z-10 cursor-pointer
                  ${isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}
              >
                <div
                  className={`py-4 text-sm text-gray-100 ${
                    isOpen ? "" : "pointer-events-none"
                  }`}
                >
                  {faq.answer}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
