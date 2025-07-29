import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonials = [
  {
    name: "Rahim Uddin",
    position: "Buyer",
    text: "This platform helped me find skilled workers quickly. Task completion was smooth and cost-effective. Highly recommended!",
    profileImg: "https://i.ibb.co/zhYK8Hd3/12-300x300.jpg",
  },
  {
    name: "Fatema Khatun",
    position: "Worker",
    text: "As a student, this website helped me earn coins by completing simple tasks. It's flexible and easy to use.",
    profileImg: "https://i.ibb.co/Xkdv4R8H/4.jpg",
  },
  {
    name: "Nayeem Rahman",
    position: "Buyer",
    text: "The bidding system is smart and fair. I got my task done perfectly within the deadline. Great experience!",
    profileImg: "https://i.ibb.co/zTqhNfkD/5-300x300.jpg",
  },
  {
    name: "Shakil Hossain",
    position: "Worker",
    text: "I love the coin system. It's exciting and keeps me motivated to complete more tasks.",
    profileImg: "https://i.ibb.co/r2jW1BQw/3.jpg",
  },
];

const settings = {
  centerMode: true,
  centerPadding: "50px",
  slidesToShow: 3,
  arrows: false,
  dots: true,
  autoplay: true,
  speed: 700,
  autoplaySpeed: 3000,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        centerPadding: "30px",
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        centerPadding: "20px",
      },
    },
  ],
};

const Testimonial = () => {
  return (
    <div className="bg-[#f4fbfa] py-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-[#144d48] mb-3">What our users say</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Real stories from buyers and workers who’ve benefited from our task marketplace.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <Slider {...settings}>
          {testimonials.map((t, i) => (
            <div key={i} className="p-4">
              <div className="bg-white p-6 rounded-xl shadow-lg border border-[#e0f2f1] hover:shadow-xl transition-all duration-300 h-full flex flex-col justify-between">
                <p className="text-gray-700 mb-4 italic">“{t.text}”</p>
                <div className="border-b my-4 border-dotted"></div>
                <div className="flex items-center gap-3">
                  <img
                    src={t.profileImg}
                    alt={t.name}
                    className="w-12 h-12 rounded-full border-2 border-[#347f77]"
                  />
                  <div>
                    <h4 className="font-semibold text-[#144d48]">{t.name}</h4>
                    <p className="text-sm text-[#347f77]">{t.position}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Testimonial;
