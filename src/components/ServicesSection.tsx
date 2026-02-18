import { motion } from "framer-motion";
import {
  Droplets,
  Microscope,
  HeartPulse,
  Baby,
  Pill,
  Activity,
  Scan,
  TestTube,
} from "lucide-react";

const services = [
  { icon: Droplets, title: "Blood Tests", desc: "Complete blood count, blood sugar, lipid profile, liver & kidney function tests." },
  { icon: Microscope, title: "Microbiology", desc: "Culture and sensitivity, urinalysis, stool analysis, and infection screening." },
  { icon: HeartPulse, title: "Cardiac Screening", desc: "ECG, cardiac enzyme markers, cholesterol panels, and cardiac risk assessment." },
  { icon: Baby, title: "Pregnancy Tests", desc: "HCG testing, prenatal screening, fertility panels, and hormonal assays." },
  { icon: Pill, title: "Drug Screening", desc: "Comprehensive drug panels, therapeutic drug monitoring, and toxicology testing." },
  { icon: Activity, title: "Hormonal Assays", desc: "Thyroid function, reproductive hormones, cortisol, insulin levels, and more." },
  { icon: Scan, title: "Ultrasound Scans", desc: "Abdominal, pelvic, obstetric, and soft tissue ultrasound imaging." },
  { icon: TestTube, title: "Genotype & Blood Group", desc: "Genotype testing, blood group typing, rhesus factor determination." },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-secondary/50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-medium text-sm uppercase tracking-widest">Our Services</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Comprehensive Diagnostic Tests
          </h2>
          <p className="text-muted-foreground text-lg">
            We offer a wide range of laboratory and diagnostic services to support your health journey.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 border border-border group hover:-translate-y-1"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:gradient-medical group-hover:text-primary-foreground transition-all duration-300">
                <service.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
