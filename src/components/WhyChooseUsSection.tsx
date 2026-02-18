import { motion } from "framer-motion";
import { ShieldCheck, Users, Zap, Award } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Proven Accuracy",
    desc: "Our quality assurance protocols and calibrated equipment ensure results you can rely on for clinical decisions.",
  },
  {
    icon: Users,
    title: "Certified Professionals",
    desc: "Our team of licensed medical laboratory scientists and technicians brings years of expertise to every test.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    desc: "Most routine test results are available within 24 hours, with urgent tests processed even faster.",
  },
  {
    icon: Award,
    title: "Modern Equipment",
    desc: "We invest in state-of-the-art diagnostic technology to provide the most comprehensive and precise results.",
  },
];

const WhyChooseUsSection = () => {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium text-sm uppercase tracking-widest">Why Choose Us</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
              Your Health Deserves the Best Diagnostics
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              At Evidence Base Medical Diagnostic Centre, we combine scientific excellence
              with compassionate care to deliver a diagnostic experience that stands apart.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {["ISO-Level Protocols", "Confidential Results", "Affordable Pricing", "Patient-First Approach"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full gradient-medical flex-shrink-0" />
                    <span className="text-foreground font-medium text-sm">{item}</span>
                  </div>
                )
              )}
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                className="bg-card rounded-xl p-6 shadow-card border border-border"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.12 }}
              >
                <div className="w-12 h-12 rounded-lg gradient-medical flex items-center justify-center mb-4">
                  <reason.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">{reason.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{reason.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
