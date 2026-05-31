import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Timer, Heart, Award } from 'lucide-react';

const CHEF_IMG_1 = 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938280149_d60a3e0d.jpg';
const CHEF_IMG_2 = 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938283640_87c55391.jpg';
const CAFE_IMG = 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938265192_74801316.jpg';

const About: React.FC = () => {
  return (
    <div>

      {/* Hero */}
      <div className="bg-[#FAFAF5] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#6B7F3A] font-semibold text-sm uppercase tracking-wider">Our Story</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-2">About Pressed.</h1>
          <p className="text-gray-500 text-lg mt-3 max-w-xl">
            We believe a great panini is an art form. Here's how we got started.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Started with a press.<br />
                <span className="text-[#6B7F3A]">Built with passion.</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Pressed. was born in 2020 from a simple idea: paninis deserve better. Tired of soggy sandwiches and bland fillings, we set out to create something worth queuing for.
                </p>
                <p>
                  We source the freshest local produce, bake our bread daily, and press every panini to golden, crispy perfection. No shortcuts. No compromises. Just damn good food.
                </p>
                <p>
                  What started as a tiny hole-in-the-wall in Rundle Mall has grown into Adelaide's favourite panini destination — now with two locations and counting.
                </p>

              </div>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 mt-8 px-8 py-3.5 bg-[#6B7F3A] text-white font-bold rounded-full hover:bg-[#5a6d30] transition-colors"
              >
                See Our Menu
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src={CHEF_IMG_1}
                alt="Chef preparing panini"
                className="w-full rounded-2xl object-cover aspect-[3/4]"
              />
              <div className="space-y-4">
                <img
                  src={CHEF_IMG_2}
                  alt="Pressing paninis"
                  className="w-full rounded-2xl object-cover aspect-square"
                />
                <img
                  src={CAFE_IMG}
                  alt="Pressed. cafe"
                  className="w-full rounded-2xl object-cover aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-24 bg-[#FAFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#6B7F3A] font-semibold text-sm uppercase tracking-wider">What Drives Us</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Leaf,
                title: 'Fresh First',
                desc: 'Every ingredient sourced fresh and local. We never compromise on quality.',
              },
              {
                icon: Timer,
                title: 'Fast & Friendly',
                desc: 'Quick service without the rush. Every customer gets our full attention.',
              },
              {
                icon: Heart,
                title: 'Made with Love',
                desc: 'Every panini is pressed with care. We treat your lunch like our own.',
              },
              {
                icon: Award,
                title: 'Always Improving',
                desc: 'New recipes, seasonal specials, and constant refinement. We never stop.',
              },
            ].map((value, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow text-center">
                <div className="w-14 h-14 mx-auto bg-[#6B7F3A]/10 rounded-2xl flex items-center justify-center mb-5">
                  <value.icon className="w-6 h-6 text-[#6B7F3A]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 sm:py-20 bg-[#6B7F3A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: '50K+', label: 'Paninis Pressed' },
              { number: '500+', label: 'Events Catered' },
              { number: '4.9', label: 'Google Rating' },
              { number: '2020', label: 'Est.' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl sm:text-4xl font-bold text-white">{stat.number}</div>
                <div className="text-white/70 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Ready to taste the difference?</h2>
          <p className="text-gray-500 text-lg mt-4">
            Come visit us or order online. We can't wait to press one for you.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link
              to="/order"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#6B7F3A] text-white font-bold rounded-full hover:bg-[#5a6d30] transition-colors"
            >
              Order Online
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-[#6B7F3A] text-[#6B7F3A] font-bold rounded-full hover:bg-[#6B7F3A] hover:text-white transition-colors"
            >
              Find Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
