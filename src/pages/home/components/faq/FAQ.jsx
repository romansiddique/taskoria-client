import React from "react";

const FAQ = () => {
  const faqs = [
    {
      question: "How can I post a task on the platform?",
      answer: "To post a task, simply log in as a buyer and click on 'Post a Task'. Fill in the required details and submit.",
    },
    {
      question: "How do workers earn coins?",
      answer: "Workers earn coins by completing tasks successfully. More completed tasks mean more coins.",
    },
    {
      question: "Is there any fee for posting a task?",
      answer: "No, posting a task is completely free for buyers.",
    },
    {
      question: "Can I edit a task after posting?",
      answer: "Yes, you can edit your task from your dashboard as long as no worker has been assigned.",
    },
    {
      question: "How are top workers selected?",
      answer: "Top workers are selected based on the highest number of coins they’ve earned from completed tasks.",
    },
  ];

  return (
    <section className="max-w-4xl mx-auto px-4 py-16 bg-[#f4fbfa]">
      <h2 className="text-4xl font-bold text-center mb-10 text-[#347f77]">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="collapse collapse-arrow border rounded-box"
            style={{
              backgroundColor: "#ffffff",
              borderColor: "#347f77",
            }}
          >
            <input type="checkbox" />
            <div
              className="collapse-title text-lg font-semibold"
              style={{ color: "#144d48" }}
            >
              {faq.question}
            </div>
            <div className="collapse-content text-gray-600">
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
