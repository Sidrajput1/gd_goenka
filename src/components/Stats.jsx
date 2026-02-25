import { Award, BookOpen, Building, Globe, GraduationCap, Lightbulb, Trophy, Users } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react'

function Stats() {

    const [counters, setCounters] = useState({
    students: 0,
    teachers: 20,
    classrooms: 10,
    activities: 10,
    awards: 0,
    countries: 1,
    programs: 15,
    years: 30
  });
  
  const sectionRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const finalValues = {
    students: '',
    teachers: 20,
    classrooms: 10,
    activities: 10,
    awards: '',
    countries: 1,
    programs: 15,
    years: 30
  };

  const animateCounter = (key, finalValue) => {
    const increment = finalValue / 100;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= finalValue) {
        setCounters(prev => ({ ...prev, [key]: finalValue }));
        clearInterval(timer);
      } else {
        setCounters(prev => ({ ...prev, [key]: Math.floor(current) }));
      }
    }, 20);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            Object.entries(finalValues).forEach(([key, value]) => {
              animateCounter(key , value);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const stats = [
    // {
    //   icon: Users,
    //   value: counters.students,
    //   label: 'Students',
    //   color: 'from-blue-500 to-blue-600',
    //   bgColor: 'bg-blue-50'
    // },
    {
      icon: GraduationCap,
      value: counters.teachers,
      label: 'Expert Teachers',
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    {
      icon: Building,
      value: counters.classrooms,
      label: 'Modern Classrooms',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: Lightbulb,
      value: counters.activities,
      label: 'Activities',
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-50'
    },
    // {
    //   icon: Trophy,
    //   value: counters.awards,
    //   label: 'Awards Won',
    //   color: 'from-red-500 to-red-600',
    //   bgColor: 'bg-red-50'
    // },
    {
      icon: Globe,
      value: counters.countries,
      label: 'Countries Represented',
      color: 'from-teal-500 to-teal-600',
      bgColor: 'bg-teal-50'
    },
    {
      icon: BookOpen,
      value: counters.programs,
      label: 'Academic Programs',
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50'
    },
    {
      icon: Award,
      value: counters.years,
      label: 'Years of Excellence',
      color: 'from-pink-500 to-pink-600',
      bgColor: 'bg-pink-50'
    }
  ];

  return (
   <section ref={sectionRef} className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">Achievements</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Numbers that reflect our commitment to educational excellence and student success
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`${stat.bgColor} bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center transform hover:scale-105 transition-all duration-300 hover:shadow-2xl group border border-white/20`}
            >
              <div className="relative mb-6">
                <div className={`bg-gradient-to-r ${stat.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                  <stat.icon className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>
              
              <div className="text-4xl font-bold text-white mb-2 font-mono">
                {stat.value.toLocaleString()}
                {stat.label.includes('Years') && '+'}
              </div>
              
              <div className="text-gray-300 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Highlights */}
        {/* <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="text-3xl font-bold text-blue-400 mb-2">98%</div>
            <div className="text-white font-medium mb-1">College Acceptance Rate</div>
            <div className="text-gray-400 text-sm">Our graduates excel in higher education</div>
          </div>
          
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="text-3xl font-bold text-teal-400 mb-2">15:1</div>
            <div className="text-white font-medium mb-1">Student-Teacher Ratio</div>
            <div className="text-gray-400 text-sm">Personalized attention for every student</div>
          </div>
          
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="text-3xl font-bold text-purple-400 mb-2">100%</div>
            <div className="text-white font-medium mb-1">Result Rate</div>
            <div className="text-gray-400 text-sm">Every student achieves their goals</div>
          </div>
        </div> */}
      </div>
    </section>
  )
}

export default Stats