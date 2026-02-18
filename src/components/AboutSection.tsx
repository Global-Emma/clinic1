import { motion } from "framer-motion";
import { Target, Eye, HeartPulse } from "lucide-react";

const cards = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To provide accurate, timely, and affordable diagnostic services that empower healthcare providers and patients to make informed health decisions.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be the most trusted medical diagnostic centre in Anambra State, setting the standard for laboratory excellence and patient care.",
  },
  {
    icon: HeartPulse,
    title: "Our Commitment",
    description:
      "We are committed to continuous improvement, investing in cutting-edge technology and training to deliver results that meet international standards.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-medium text-sm uppercase tracking-widest">About Us</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Diagnostics You Can Trust
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Evidence Base Medical Diagnostic Centre is a professionally managed laboratory
            in Awka, Anambra, dedicated to providing reliable diagnostic testing with
            compassion and integrity.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              className="bg-card rounded-xl p-8 shadow-card hover:shadow-card-hover transition-shadow duration-300 border border-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-5">
                <card.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">{card.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
