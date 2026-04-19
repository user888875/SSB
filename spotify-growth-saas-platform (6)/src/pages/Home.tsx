import { useApp } from '../context/AppContext';
import Logo from '../components/Logo';
import { 
  TrendingUp, 
  Shield, 
  Zap, 
  BarChart3, 
  CheckCircle, 
  ChevronRight,
  Disc3,
  ArrowRight,
  Star,
  HelpCircle
} from 'lucide-react';

export default function Home() {
  const { setCurrentPage, packages } = useApp();

  const benefits = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Official Spotify Ads',
      description: 'Real streams delivered via direct campaigns on official Spotify Ad Platforms (Marquee, Showcase, Sponsored Sessions).'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: '100% Monetized & Safe',
      description: 'No playlisting bot farms. All streams are generated legally, entirely safe, and earn you royalties directly on Spotify.'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Instant Algorithm Push',
      description: 'Drive high-retention plays that wake up the Spotify algorithmic engine (Discover Weekly & Release Radar).'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Live Delivery Status',
      description: 'Track campaign engagement alongside live conversion statistics right from your customized hub.'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Submit Your Track',
      description: 'Paste your track link from Spotify directly and specify the exact genre.'
    },
    {
      number: '02',
      title: 'Select Package',
      description: 'Review monetized volume tiers built on authentic Spotify promotions.'
    },
    {
      number: '03',
      title: 'Secure Processing',
      description: 'Proceed swiftly using safe infrastructure enabled through Stripe checkout.'
    },
    {
      number: '04',
      title: 'Deploy & Audit',
      description: 'Our team fires up localized Ads. Sit back and harvest legit listener additions.'
    }
  ];

  const faqs = [
    {
      question: 'Where do these streams come from?',
      answer: 'Unlike generic promotional platforms relying heavily on easily manipulated public playlists, StreamBoost builds direct promotions exclusively over Spotify Ad Studio platforms (including Native Marquee or Audio ads). Listeners stream music safely via ad platforms.'
    },
    {
      question: 'Are campaigns safe from bans or flags?',
      answer: 'Totally safe. Spotify restricts playlists artificially inflating numbers through bots. Ads bypass this threat naturally since the ad format lives entirely native to your favorite application ecosystem.'
    },
    {
      question: 'Will I accrue Royalties for my campaign streams?',
      answer: 'Absolutely. Every stream initiated qualifies fully under standardized streaming payment agreements supported through distributed publishers globally.'
    },
    {
      question: 'Can I select targeted audiences?',
      answer: 'No, our official Spotify Ads run worldwide. Running campaigns globally allows us to keep advertising costs as low as possible for you while maximizing overall stream delivery. Listeners primarily stem from established music markets including the USA, UK, Canada, New Zealand, and European Union.'
    }
  ];

  const testimonials = [
    {
      name: 'Alex Rivers',
      role: 'Independent Artist',
      content: 'StreamBoost helped me get my first 50K streams. The growth was completely driven by legitimate ads and my Spotify algorithm picked up momentum!',
      rating: 5
    },
    {
      name: 'Maya Chen',
      role: 'Singer-Songwriter',
      content: 'I was skeptical at first, but the results speak for themselves. My track went from 200 to 15,000 streams in just 3 weeks.',
      rating: 5
    },
    {
      name: 'The Midnight Collective',
      role: 'Band',
      content: 'Best investment we\'ve made for our music career. The analytics dashboard is incredibly helpful for tracking our growth.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => setCurrentPage('home')}>
              <Logo size="md" />
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#how-it-works" className="text-slate-300 hover:text-white transition-colors">How It Works</a>
              <a href="#pricing" className="text-slate-300 hover:text-white transition-colors">Pricing</a>
              <a href="#faq" className="text-slate-300 hover:text-white transition-colors">FAQ</a>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setCurrentPage('login')}
                className="px-4 py-2 text-slate-300 hover:text-white transition-colors"
              >
                Log In
              </button>
              <button 
                onClick={() => setCurrentPage('signup')}
                className="px-5 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-cyan-600 transition-all shadow-lg shadow-emerald-500/25"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-8">
              <Disc3 className="w-4 h-4 text-emerald-400 animate-spin" style={{ animationDuration: '3s' }} />
              <span className="text-emerald-400 text-sm font-medium">Trusted by 10,000+ artists worldwide</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Grow Your Spotify
              <span className="block bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Streams with Ads
              </span>
            </h1>
            <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
              Get your music heard by thousands of real listeners. Stream monetization and growth delivered securely through certified Spotify Ad Studio operations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => setCurrentPage('signup')}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-cyan-600 transition-all shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2"
              >
                Start Growing Today
                <ArrowRight className="w-5 h-5" />
              </button>

            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              { value: '10M+', label: 'Streams Delivered' },
              { value: '6K+', label: 'Artists Served' },
              { value: '98%', label: 'Satisfaction Rate' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-slate-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Getting your music promoted is simple. Four easy steps to start growing your streams.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {index < 3 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-emerald-500/50 to-transparent z-0"></div>
                )}
                <div className="relative z-10">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 flex items-center justify-center mb-6">
                    <span className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-slate-400">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Artists Choose StreamBoost</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We're not just another promo service. We're your partner in building a sustainable music career.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-emerald-500/50 transition-all group"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center mb-4 text-emerald-400 group-hover:scale-110 transition-transform">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                <p className="text-slate-400 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>





      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Choose the package that fits your goals. No hidden fees, no surprises.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {packages.map((pkg) => (
              <div 
                key={pkg.id}
                className={`relative rounded-2xl p-8 flex flex-col justify-between ${
                  pkg.id === 'free-trial'
                    ? 'bg-gradient-to-b from-purple-500/20 to-indigo-500/20 border-2 border-purple-400 shadow-xl shadow-purple-500/10'
                    : pkg.popular 
                    ? 'bg-gradient-to-b from-emerald-500/10 to-cyan-500/10 border-2 border-emerald-500/50' 
                    : 'bg-slate-800/50 border border-slate-700/50'
                }`}
              >
                <div>
                  {pkg.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full text-white text-sm font-semibold">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-bold text-white">
                      {pkg.price === 0 ? 'Free' : `$${pkg.price}`}
                    </span>
                    <span className="text-slate-400">/campaign</span>
                  </div>
                <p className="text-emerald-400 font-medium mb-6">{pkg.estimatedStreams} streams</p>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-slate-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                </div>
                <button 
                  onClick={() => setCurrentPage('signup')}
                  className={`w-full py-3 rounded-xl font-semibold transition-all mt-6 ${
                    pkg.id === 'free-trial'
                      ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white hover:from-purple-600 hover:to-indigo-600 shadow-lg shadow-purple-500/25'
                      : pkg.popular
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:from-emerald-600 hover:to-cyan-600 shadow-lg shadow-emerald-500/25'
                      : 'bg-slate-700 text-white hover:bg-slate-600'
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Artists Say</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Join thousands of artists who have grown their audience with StreamBoost.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-300 mb-6">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-sm text-slate-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-400">
              Got questions? We've got answers.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details 
                key={index} 
                className="group rounded-xl bg-slate-800/50 border border-slate-700/50 overflow-hidden"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer">
                  <span className="font-semibold text-white flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-emerald-400" />
                    {faq.question}
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-open:rotate-90 transition-transform" />
                </summary>
                <div className="px-6 pb-6 text-slate-400">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-3xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/30 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-cyan-500/30 rounded-full blur-3xl"></div>
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Grow Your Music?
              </h2>
              <p className="text-slate-300 mb-8 max-w-xl mx-auto">
                Join thousands of artists who have already boosted their Spotify presence. Start your first campaign today.
              </p>
              <button 
                onClick={() => setCurrentPage('signup')}
                className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-cyan-600 transition-all shadow-xl shadow-emerald-500/25 inline-flex items-center gap-2"
              >
                Create Free Account
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center">
              <Logo size="sm" />
            </div>
            <div className="flex items-center gap-6 text-slate-400 text-sm">
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            <div className="text-slate-500 text-sm">
              © 2024 StreamBoost. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
