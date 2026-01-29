import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "Katalisia transformed my content growth strategy. The AI insights are incredibly actionable, and I've landed dream brand deals across multiple platforms!",
      author: "@CreatorPro",
      followers: "500K+ Followers",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
      type: "creator"
    },
    {
      quote: "Finding authentic creators used to be a nightmare. Katalisia's intelligent targeting and transparent analytics made our last campaign the most successful yet. True ROI!",
      author: "Marketing Director",
      company: "Leading Tech Brand",
      logo: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400",
      type: "brand"
    },
    {
      quote: "I finally understand my audience and how to monetize smarter! The platform is intuitive, and I'm earning more than ever before with data-backed decisions across all my social media.",
      author: "@GamingGuru",
      followers: "1.2M Followers",
      avatar: "https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=400",
      type: "creator"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-secondary-900 to-secondary-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Don't Just Take Our Word For It.
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Hear from creators and brands who are already seeing exponential results with Katalisia's intelligence.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-12 w-12 h-12 bg-secondary-800 hover:bg-secondary-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-12 w-12 h-12 bg-secondary-800 hover:bg-secondary-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Testimonial Card */}
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-secondary-700 min-h-[300px] flex flex-col justify-center">
            <div className="text-center">
              <Quote className="w-12 h-12 text-accent-400 mx-auto mb-6" />
              
              <blockquote className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8 font-medium">
                "{testimonials[currentTestimonial].quote}"
              </blockquote>

              <div className="flex items-center justify-center space-x-4">
                {testimonials[currentTestimonial].type === 'creator' ? (
                  <>
                    <img
                      src={testimonials[currentTestimonial].avatar}
                      alt={testimonials[currentTestimonial].author}
                      className="w-16 h-16 rounded-full object-cover border-2 border-accent-500"
                    />
                    <div className="text-left">
                      <div className="text-lg font-semibold text-white">
                        {testimonials[currentTestimonial].author}
                      </div>
                      <div className="text-accent-400 font-medium">
                        {testimonials[currentTestimonial].followers}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center">
                      <img
                        src={testimonials[currentTestimonial].logo}
                        alt={testimonials[currentTestimonial].company}
                        className="w-12 h-12 object-contain"
                      />
                    </div>
                    <div className="text-left">
                      <div className="text-lg font-semibold text-white">
                        {testimonials[currentTestimonial].author}
                      </div>
                      <div className="text-primary-400 font-medium">
                        {testimonials[currentTestimonial].company}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial 
                    ? 'bg-accent-500 w-8' 
                    : 'bg-secondary-600 hover:bg-secondary-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;