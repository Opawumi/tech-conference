import React, { useState } from 'react';

const faqs = [
  {
    question: 'Is the event free?',
    answer: 'Yes! The event is free for all registered participants.'
  },
  {
    question: 'Where is the venue?',
    answer: 'The event will take place at McGeorge Consulting Ltd Ilorin, Kwara State.'
  },
  {
    question: 'Can I attend virtually?',
    answer: 'Yes, we will provide a live stream link after registration.'
  },
  {
    question: 'Will certificates be issued?',
    answer: 'Yes, digital certificates will be sent to your registered email.'
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq">
      <h2>Frequently Asked Questions</h2>
      {faqs.map((faq, index) => (
        <div className="faq-item" key={index}>
          <button onClick={() => toggle(index)}>
            {faq.question}
          </button>
          {activeIndex === index && <p>{faq.answer}</p>}
        </div>
      ))}
    </section>
  );
};

export default FAQ;
