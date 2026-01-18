import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";

/**
 * Contact Component
 *
 * Displays contact information with appropriate links and accessibility.
 * Features:
 * - Email with mailto: link
 * - Phone with tel: link
 * - Conditional WhatsApp with wa.me link
 * - shadcn/ui Card component for structure
 * - Motion animations for engagement
 * - Appropriate icons for each contact method
 * - Proper semantic HTML and accessibility
 *
 * Requirements: 10.1, 10.2, 10.3, 10.4, 10.5
 */
const Contact = ({ contact }) => {
  const { email, phone, whatsapp } = contact;

  /**
   * Format phone number for display (removes +1 country code for US numbers)
   */
  const formatPhoneDisplay = (phoneNumber) => {
    if (!phoneNumber) return "";
    if (phoneNumber.startsWith("+1")) {
      return phoneNumber.substring(2);
    }
    return phoneNumber;
  };

  /**
   * Format WhatsApp URL
   */
  const getWhatsAppUrl = (whatsappNumber) => {
    if (!whatsappNumber) return "";
    const cleanNumber = whatsappNumber.replace(/[^\d]/g, "");
    return `https://wa.me/${cleanNumber}`;
  };

  // Contact methods configuration with cyan theme colors
  const contactMethods = [
    {
      id: "email",
      icon: Mail,
      title: "Email",
      value: email,
      displayValue: email,
      href: `mailto:${email}`,
      ariaLabel: `Send email to ${email}`,
      color: "from-cyan-500 to-teal-500",
      show: true,
    },
    {
      id: "phone",
      icon: Phone,
      title: "Phone",
      value: phone,
      displayValue: formatPhoneDisplay(phone),
      href: `tel:${phone}`,
      ariaLabel: `Call ${formatPhoneDisplay(phone)}`,
      color: "from-emerald-500 to-green-500",
      show: true,
    },
    {
      id: "whatsapp",
      icon: MessageCircle,
      title: "WhatsApp",
      value: whatsapp,
      displayValue: formatPhoneDisplay(whatsapp),
      href: getWhatsAppUrl(whatsapp),
      ariaLabel: `Message on WhatsApp ${formatPhoneDisplay(whatsapp)}`,
      color: "from-green-500 to-emerald-500",
      external: true,
      show: !!whatsapp,
    },
  ].filter((method) => method.show);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-20 md:py-24 px-4 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-0 w-48 h-48 sm:w-72 sm:h-72 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-teal-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium bg-primary/10 text-primary rounded-full">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Let's{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from
            you.
          </p>
        </motion.div>

        {/* Contact Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {contactMethods.map((method) => {
            const IconComponent = method.icon;

            return (
              <motion.div key={method.id} variants={itemVariants}>
                <Card className="group relative h-full overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-5 sm:p-6 md:p-8">
                    {/* Gradient Icon Background */}
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${method.color} mb-4 sm:mb-5 shadow-lg`}
                    >
                      <IconComponent
                        className="h-6 w-6 sm:h-7 sm:w-7 text-white"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Content */}
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">
                      {method.title}
                    </h3>

                    <a
                      href={method.href}
                      target={method.external ? "_blank" : undefined}
                      rel={method.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm sm:text-base break-all group/link"
                      aria-label={method.ariaLabel}
                    >
                      <span>{method.displayValue}</span>
                      <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all flex-shrink-0" />
                    </a>
                  </CardContent>

                  {/* Decorative gradient overlay on hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}
                  />
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to Action Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className="border-0 bg-gradient-to-r from-cyan-500/10 via-teal-500/5 to-cyan-500/10 shadow-lg">
            <CardContent className="p-6 sm:p-8 md:p-12 text-center">
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-foreground mb-3">
                Ready to start your next project?
              </h3>
              <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-xl mx-auto mb-6">
                I'm always open to discussing new opportunities, collaborations,
                or just having a chat about technology.
              </p>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-background font-medium rounded-full hover:from-cyan-600 hover:to-teal-600 transition-all shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/30"
              >
                <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
                Send me an email
              </a>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
