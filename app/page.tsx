"use client";
/** 
* @license

*/

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  School, 
  Users, 
  Lightbulb, 
  Target, 
  CheckCircle2, 
  ArrowRight, 
  ChevronRight,
  Globe,
  Zap,
  ShieldCheck,
  CreditCard,
  LayoutDashboard,
  Plus,
  Minus
} from 'lucide-react';
import Logo from './components/logo';

export default function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone:'',
    email: '',
    organization: '',
    role: 'Choose role',
    state: 'Select state',
    type: 'Institution type',
    interest: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('https://formspree.io/f/mojyvjjq', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setIsSubmitted(true);
      } else {
        console.error('Form submission failed');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const stats = [
    { label: 'Target Schools', value: '3,700+', icon: School },
    { label: 'Educators', value: '30,000+', icon: Users },
    { label: 'Innovators', value: '500,000+', icon: Lightbulb },
    { label: 'Pilot Goal', value: '100 Schools', icon: Target },
  ];

  const partners = [
    { name: 'TECH2GRASSROOTSAFRICA', role: 'Strategic Partner' },
    { name: 'Kwara State Ministry of Education', role: 'Government Partner' },
    { name: 'Digital Innovation Schools Nigeria', role: 'Lead Organization' },
  ];

  const audiences = [
    {
      title: 'Schools',
      desc: 'Join the first wave of schools getting access to innovation dashboards, educator tools, analytics, and subsidized EdTech solutions.',
      icon: School
    },
    {
      title: 'Teachers',
      desc: 'Get access to AI lesson planning, student progress tracking, certification pathways, and national innovation challenges.',
      icon: Users
    },
    {
      title: 'Parents',
      desc: 'Track your child’s innovation journey, view progress reports, and access future-focused learning opportunities.',
      icon: Users
    },
    {
      title: 'Partners & Sponsors',
      desc: 'Reach verified schools, support national innovation development, and join the DISN partner ecosystem.',
      icon: Globe
    },
  ];

  const benefits = [
    'Priority access before national launch',
    'Early pilot invitation for selected schools',
    'Founding member pricing and launch updates',
    'Exclusive access to DISN partner opportunities',
    'First notification when portal onboarding opens',
    'Access to resources, webinars, and implementation guidance',
  ];

  const features = [
    { title: 'Multi-school onboarding infrastructure', icon: Zap },
    { title: 'School admin, teacher, parent, sponsor, and innovator dashboards', icon: LayoutDashboard },
    { title: 'Innovation Growth Intelligence System (IGIS)', icon: ShieldCheck },
    { title: 'National challenge board and community collaboration tools', icon: Users },
    { title: 'Paystack-powered onboarding and school payments', icon: CreditCard },
    { title: 'EdTech Marketplace with subsidized partner pricing', icon: Globe },
  ];

  const faqs = [
    {
      question: 'What is DISN and who is it for?',
      answer: 'DISN is a national multi-tenant digital innovation platform designed for schools, teachers, innovators, parents, sponsors, and EdTech partners across Nigeria. It provides innovation dashboards, educator tools, student tracking, and access to subsidized EdTech solutions.'
    },
    {
      question: 'When will DISN be available?',
      answer: 'DISN is currently in the early access phase. Selected pilot schools will receive invitations in structured onboarding waves. By joining the waitlist, you\'ll be among the first to access the platform when it launches.'
    },
    {
      question: 'What are the costs associated with DISN?',
      answer: 'Early registrants receive founding member pricing with access to subsidized EdTech solutions through our marketplace. Specific pricing will be shared with pilot schools during onboarding.'
    },
    {
      question: 'How do I get early access?',
      answer: 'Simply join the waitlist with your school details, role, and location. DISN will segment registrants by role and readiness, then send invitations to selected users for phased pilot access.'
    },
    {
      question: 'Can individual teachers join, or does my entire school need to sign up?',
      answer: 'Both are possible! Teachers can join individually to access lesson planning and professional development tools, but schools benefit most from full institutional adoption of the platform.'
    },
    {
      question: 'What kind of data does DISN collect and how is it protected?',
      answer: 'DISN collects school information, educator profiles, and student learning data to provide analytics and insights. All data is handled securely and in compliance with Nigerian data protection standards.'
    },
    {
      question: 'How do I integrate DISN with my school\'s existing systems?',
      answer: 'DISN is designed to work alongside existing school management systems. Integration guides and technical support will be provided during the onboarding process for pilot schools.'
    },
    {
      question: 'What support is available during onboarding?',
      answer: 'Pilot schools receive dedicated onboarding support, implementation guidance, webinars, and access to a resource library. Our team is available to help with setup and initial training.'
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-brand-blue/10">
      
      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className=""> <Logo /> </div>
              <div className="font-display font-bold text-xl tracking-tight text-brand-blue">
                DISN <span className="text-brand-orange">PORTAL</span>
              </div>
            </div>
            
            <div className="hidden md:flex flex-wrap justify-center items-center gap-6 md:gap-8">
              {partners.map((partner) => (
                <div key={partner.name} className="flex flex-col items-center md:items-start">
                  <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">{partner.role}</span>
                  <span className="text-xs font-bold text-slate-600">{partner.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(27,70,194,0.05),_transparent_40%),radial-gradient(circle_at_bottom_left,_rgba(212,160,23,0.05),_transparent_40%)]" />
        
        <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-blue/20 bg-brand-blue/5 px-4 py-1.5 text-sm font-semibold text-brand-blue">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-blue opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-blue"></span>
                </span>
                National Rollout Waitlist Open
              </div>
              <h1 className="font-display max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Join the waitlist for the <span className="text-brand-blue">DISN National</span> <span className="text-brand-orange">Digital Innovation</span> Portal
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
                A national multi-tenant innovation platform built for schools, teachers, innovators, parents, sponsors, and EdTech partners across Nigeria.
              </p>
              
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#waitlist"
                  className="group relative flex items-center gap-2 overflow-hidden rounded-2xl bg-brand-blue px-8 py-4 text-sm font-bold text-white transition-all hover:bg-brand-blue/90 active:scale-95 shadow-lg shadow-brand-blue/20"
                >
                  Join Waitlist
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#preview"
                  className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-8 py-4 text-sm font-bold text-slate-600 transition-all hover:bg-slate-50 active:scale-95"
                >
                  See What’s Coming
                </a>
              </div>

              <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.map((item, idx) => (
                  <motion.div 
                    key={item.label} 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * idx }}
                    className="group rounded-2xl border border-slate-100 bg-slate-50/50 p-5 transition-all hover:border-brand-blue/20 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50"
                  >
                    <item.icon className="mb-3 h-5 w-5 text-brand-blue" />
                    <div className="text-2xl font-bold text-slate-900">{item.value}</div>
                    <div className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">{item.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-[32px] bg-gradient-to-br from-brand-blue/10 to-brand-gold/10 blur-2xl" />
              <div className="relative rounded-[28px] border border-slate-200 bg-white p-1 shadow-2xl shadow-slate-200">
                <div className="rounded-[24px] border border-slate-100 bg-white p-8">
                  <AnimatePresence mode="wait">
                    {!isSubmitted ? (
                      <motion.div
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <div className="mb-8 flex items-center justify-between">
                          <div>
                            <div className="text-sm font-bold text-brand-blue uppercase tracking-wider">Early Access Panel</div>
                            <div className="mt-1 text-2xl font-extrabold text-slate-900">Reserve Your Invite</div>
                          </div>
                          <div className="rounded-full border border-brand-gold/20 bg-brand-gold/10 px-3 py-1 text-xs font-bold text-brand-gold">
                            DISN Beta
                          </div>
                        </div>

                        <form id="waitlist" onSubmit={handleSubmit} className="space-y-4">
                          <div className="grid gap-4 sm:grid-cols-2">
                            <input
                              required
                              type="text"
                              placeholder="Full name"
                              value={formData.name}
                              onChange={(e) => setFormData({...formData, name: e.target.value})}
                              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-brand-blue focus:bg-white focus:ring-4 focus:ring-brand-blue/5"
                            />
                            <input
                              required
                              type="email"
                              placeholder="Work email"
                              value={formData.email}
                              onChange={(e) => setFormData({...formData, email: e.target.value})}
                              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-brand-blue focus:bg-white focus:ring-4 focus:ring-brand-blue/5"
                            />
                          </div>

                          <div className="grid gap-4 sm:grid-cols-2">
                            <input
                              required
                              type="text"
                              placeholder="School / Organization"
                              value={formData.organization}
                              onChange={(e) => setFormData({...formData, organization: e.target.value})}
                              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-brand-blue focus:bg-white focus:ring-4 focus:ring-brand-blue/5"
                            />
                            <select 
                              value={formData.role}
                              onChange={(e) => setFormData({...formData, role: e.target.value})}
                              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-500 outline-none transition-all focus:border-brand-blue focus:bg-white"
                            >
                              <option disabled>Choose role</option>
                              <option>School Admin</option>
                              <option>Teacher</option>
                              <option>Parent</option>
                              <option>Sponsor</option>
                              <option>Partner</option>
                              <option>Investor</option>
                            </select>
                          </div>

                          <div className="grid gap-4 sm:grid-cols-2">
                            <select 
                              value={formData.state}
                              onChange={(e) => setFormData({...formData, state: e.target.value})}
                              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-500 outline-none transition-all focus:border-brand-blue focus:bg-white"
                            >
                              <option disabled>Select state</option>
                              <option>Lagos</option>
                              <option>Abuja</option>
                              <option>Kwara</option>
                              <option>Oyo</option>
                              <option>Rivers</option>
                            </select>
                            <select 
                              value={formData.type}
                              onChange={(e) => setFormData({...formData, type: e.target.value})}
                              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-500 outline-none transition-all focus:border-brand-blue focus:bg-white"
                            >
                              <option disabled>Institution type</option>
                              <option>Primary School</option>
                              <option>Secondary School</option>
                              <option>Private School Group</option>
                              <option>Public School</option>
                              <option>EdTech Partner</option>
                            </select>
                          </div>
                          <div className="grid gap-4 sm:grid-cols-2">
                          <input
                              required
                              type="tel"
                              placeholder="Phone number"
                              value={formData.phone}
                              onChange={(e) => setFormData({...formData, phone: e.target.value})}
                              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-brand-blue focus:bg-white focus:ring-4 focus:ring-brand-blue/5"
                            />
                            </div>
                          <textarea
                            placeholder="What are you most interested in?"
                            rows={3}
                            value={formData.interest}
                            onChange={(e) => setFormData({...formData, interest: e.target.value})}
                            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-brand-blue focus:bg-white focus:ring-4 focus:ring-brand-blue/5"
                          />

                          <label className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-500 transition-colors hover:bg-slate-100/50">
                            <input type="checkbox" required className="mt-1 h-4 w-4 rounded border-slate-300 bg-white text-brand-blue focus:ring-brand-blue/20" />
                            <span>
                              I agree to receive launch updates, pilot invitations, and product access information from DISN.
                            </span>
                          </label>

                          <button
                            type="submit"
                            className="w-full rounded-2xl bg-brand-blue px-5 py-4 text-sm font-bold text-white transition-all hover:bg-brand-blue/90 active:scale-[0.98] shadow-lg shadow-brand-blue/20"
                          >
                            Join the DISN Waitlist
                          </button>

                          <p className="text-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Early registrants get priority onboarding
                          </p>
                        </form>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center py-12 text-center"
                      >
                        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                          <CheckCircle2 className="h-10 w-10" />
                        </div>
                        <h3 className="text-2xl font-extrabold text-slate-900">You're on the list!</h3>
                        <p className="mt-4 text-slate-500">
                          Thank you for joining the DISN waitlist. We'll send you an invitation email to <span className="text-brand-blue font-bold">{formData.email}</span> once DISN portal is live.
                        </p>
                        <button
                          onClick={() => setIsSubmitted(false)}
                          className="mt-8 text-sm font-bold text-brand-blue hover:underline"
                        >
                          Submit another response
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8" id="preview">
        <div className="max-w-3xl">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand-orange">Why Join Early</div>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            National infrastructure for the future of education
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            DISN is a multi-tenant digital innovation platform designed to scale school onboarding, educator growth, and student success across Nigeria.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, idx) => (
            <motion.div 
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group rounded-[32px] border border-slate-100 bg-white p-8 transition-all hover:border-brand-blue/20 hover:shadow-2xl hover:shadow-slate-200/50"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/5 text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-white">
                <feature.icon className="h-6 w-6" />
              </div>
              <p className="text-lg font-bold leading-relaxed text-slate-800">{feature.title}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Audiences Section */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">Who It’s For</div>
              <h3 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Designed for the people driving school innovation</h3>
              <p className="mt-6 text-lg text-slate-600">
                The waitlist captures interest across the full DISN ecosystem so invites can be sent in structured onboarding waves.
              </p>
              
              <div className="mt-10 flex flex-col gap-4">
                {['Verified School Profiles', 'Educator Portfolios', 'Parent Portals', 'Sponsor Dashboards'].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-slate-700">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <span className="font-bold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {audiences.map((item, idx) => (
                <motion.div 
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="rounded-[28px] border border-slate-200 bg-white p-6 transition-all hover:border-brand-blue/30 hover:shadow-xl hover:shadow-slate-200/50"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue/5 text-brand-blue">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="text-xl font-extrabold text-slate-900">{item.title}</div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits & Flow Section */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[32px] border border-slate-200 bg-white p-10 shadow-sm">
            <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">Early Access Benefits</div>
            <h3 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900">Why schools and partners should not wait</h3>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {benefits.map((item, idx) => (
                <motion.div 
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/50 p-5 text-sm leading-relaxed text-slate-600 transition-all hover:border-brand-blue/20 hover:bg-white"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  <span className="font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-brand-blue/10 bg-gradient-to-br from-brand-blue/5 to-brand-gold/5 p-10">
            <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">Launch Flow</div>
            <h3 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900">Simple MVP funnel</h3>
            <div className="mt-10 space-y-6">
              {[
                'Join waitlist with role, school, and contact details',
                'DISN segments registrants by role and readiness',
                'Selected users receive email invite and onboarding link',
                'Pilot schools get phased access before national rollout',
              ].map((step, index) => (
                <motion.div 
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-5 rounded-2xl border border-white bg-white/60 p-5 shadow-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-blue font-bold text-white shadow-lg shadow-brand-blue/20">
                    {index + 1}
                  </div>
                  <p className="pt-2 text-sm font-bold leading-relaxed text-slate-700">{step}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[40px] border border-brand-blue/20 bg-brand-blue px-8 py-20 text-center sm:px-16"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.1),_transparent_70%)]" />
          <div className="relative mx-auto max-w-3xl">
            <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold">Ready for Invite Access</div>
            <h3 className="font-display mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Position your school for the first DISN onboarding wave
            </h3>
            <p className="mt-6 text-lg text-white/80">
              Join the waitlist now and be among the first schools, teachers, parents, and partners invited into the DISN portal.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#waitlist"
                className="group flex items-center gap-2 rounded-2xl bg-white px-10 py-5 text-base font-bold text-brand-blue transition-all hover:bg-brand-gold hover:text-white active:scale-95 shadow-xl"
              >
                Reserve My Spot
                <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-3xl px-6 py-24 lg:px-8">
        <div className="mb-16 text-center">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">Have Questions?</div>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-6 text-lg text-slate-600">
            Everything you need to know about DISN and getting started with the platform.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all hover:border-brand-blue/30 hover:shadow-lg"
            >
              <button
                onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-slate-50/50 transition-colors"
              >
                <span className="text-base font-bold text-slate-900 pr-4">{faq.question}</span>
                <div className="flex-shrink-0 text-brand-blue">
                  {expandedFaq === idx ? (
                    <Minus className="h-5 w-5" />
                  ) : (
                    <Plus className="h-5 w-5" />
                  )}
                </div>
              </button>
              <AnimatePresence>
                {expandedFaq === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden border-t border-slate-100"
                  >
                    <p className="px-6 py-5 text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
          <p className="text-slate-600 mb-4">Still have questions?</p>
          <a href="mailto:tech2disn@gmail.com" className="text-base font-bold text-brand-blue hover:underline">
            Get in touch with our team
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 bg-white">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <div className="flex items-center justify-center gap-2 text-xl font-bold tracking-tight text-brand-blue">
            <div className=""> <Logo /> </div>
            DISN PORTAL
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-8 text-xs font-bold uppercase tracking-widest text-slate-400">
            <span>TECH2GRASSROOTSAFRICA</span>
            <span>KWARA STATE MINISTRY OF EDUCATION</span>
            <span>DISN NIGERIA</span>
          </div>
          <p className="mt-8 text-sm text-slate-400">
            © {new Date().getFullYear()} Digital Innovation School Nigeria. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}


