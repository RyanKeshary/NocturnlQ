import { Check, Moon, Heart, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

const PricingSection = () => {
  const cards = [
    {
      id: "night-owl",
      name: "Night Owl",
      icon: <Moon size={32} className="text-[#ea580c]" />,
      priceDisplay: "FREE",
      priceMuted: "forever",
      description: "For individuals starting their late-night health journey.",
      features: [
        "Personal NightScore updated after every order",
        "Weekly Monday insight report with your top risk patterns",
        "Basic healthier alternative suggestions when you browse Swiggy or Zomato",
        "City-level public health alerts for your area",
        "Food risk breakdown for 2000 plus Indian menu items"
      ],
      btnText: "Start Free",
      isOutlined: true,
      order: "order-1"
    },
    {
      id: "health-conscious",
      name: "Health Conscious",
      icon: (
        <div className="relative inline-block text-[#ea580c]">
          <Heart size={32} />
          <svg className="absolute -top-1 -right-1 w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
          </svg>
        </div>
      ),
      priceDisplay: "₹299",
      priceMuted: "per month",
      description: "For people serious about changing what midnight looks like for their body.",
      features: [
        "Everything in Night Owl",
        "5-year NCD risk forecast based on your ordering patterns",
        "Hunger timing predictor",
        "Loss-aversion streak system",
        "Doctor-ready PDF export of your 90-day eating pattern",
        "Social accountability circles",
        "WhatsApp nudge channel",
        "Menstrual cycle awareness module"
      ],
      btnText: "Start 14-Day Free Trial",
      isOutlined: false,
      badge: "Most Popular",
      order: "order-first md:order-2"
    },
    {
      id: "city-intel",
      name: "City Intel",
      icon: <Building2 size={32} className="text-[#14b8a6]" />,
      priceDisplay: "Custom Pricing",
      priceMuted: "Contact us for institutional rates",
      description: "For public health officials, researchers, and government health departments.",
      features: [
        "Full city-level population surveillance dashboard",
        "Geographic heatmaps by pincode and zone",
        "Demographic vulnerability breakdown by age group and gender",
        "Predictive disease projection for next 3 to 6 months",
        "Policy brief engine for grant applications and government submissions",
        "Night shift worker module",
        "Longitudinal cohort data platform compatible with ICMR and AIIMS",
        "IRB-compliant anonymized data export",
        "Dedicated research support and onboarding"
      ],
      btnText: "Request a Demo",
      isOutlined: true,
      order: "order-3"
    }
  ];

  return (
    <section className="section-padding bg-(--color-bg-deep) relative overflow-hidden" id="intelligence-plans">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-full bg-linear-to-b from-[#ea580c]/5 to-transparent blur-[120px] -z-10" />

      <div className="container relative z-10">
        {/* Header Block */}
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-fluid-small font-black uppercase tracking-[0.4em] text-[#ea580c] mb-4"
          >
            Access Tiers
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-fluid-h2 font-black text-(--color-text-bright) mb-6 uppercase tracking-tightest italic"
          >
            The NightScore <span className="text-[#ea580c] not-italic">Intelligence</span> Plans
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-fluid-body text-(--color-text-dim)/60 font-medium italic"
          >
            For night owls who want clarity, and cities that need data.
          </motion.p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {cards.map((card) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`relative flex flex-col h-full glass-panel p-8 hover-glow border-white/5 ${card.order} ${card.badge ? 'lg:scale-105 border-[#ea580c]/20 ring-1 ring-[#ea580c]/20 z-10 shadow-[#ea580c]/5' : ''}`}
            >
              {card.badge && (
                <div className="absolute top-8 right-8">
                  <span className="bg-[#ea580c] text-black text-[10px] font-black uppercase px-3 py-1.5 rounded-xl tracking-widest shadow-lg">
                    {card.badge}
                  </span>
                </div>
              )}

              <div className="mb-8">
                <div className="mb-6">{card.icon}</div>
                <h3 className="text-fluid-card font-black text-(--color-text-bright) mb-2">{card.name}</h3>
                
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-fluid-h2 font-black text-(--color-text-bright) uppercase tracking-tighter">
                    {card.priceDisplay}
                  </span>
                  <span className="text-fluid-small font-bold text-(--color-text-dim)/50 uppercase italic">
                    {card.priceMuted}
                  </span>
                </div>
                
                <p className="text-fluid-small font-medium text-(--color-text-dim)/70 italic mb-6 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="h-px bg-white/5 mb-8" />

              <ul className="space-y-4 mb-10 flex-1">
                {card.features.map((feature, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <Check size={16} className="text-[#14b8a6] shrink-0 mt-0.5" />
                    <span className="text-fluid-small font-medium text-(--color-text-dim)/80 leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full touch-target py-4 rounded-xl font-black text-fluid-button uppercase tracking-widest transition-all duration-300 active:scale-95 shadow-xl ${
                  card.isOutlined 
                  ? 'border-2 border-white/10 text-white hover:bg-white/5 hover:border-[#ea580c]/40' 
                  : 'bg-[#ea580c] text-black hover:bg-[#f97316] shadow-orange-500/20'
                }`}
              >
                {card.btnText}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Footer Sentence */}
        <div className="mt-20 text-center">
          <p className="text-fluid-small text-(--color-text-dim)/70 font-medium italic opacity-70 max-w-3xl mx-auto">
            All plans include IRB-compliant data governance. Individual data is never shared with the public health layer without explicit user consent.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
