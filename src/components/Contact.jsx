import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { motion as Motion } from "motion/react";

/**
 * Contact Component — Editorial Closing Spread
 */
const Contact = ({ contact }) => {
  const { email, phone, whatsapp } = contact;

  const formatPhoneDisplay = (phoneNumber) => {
    if (!phoneNumber) return "";
    if (phoneNumber.startsWith("+1")) {
      return phoneNumber.substring(2);
    }
    return phoneNumber;
  };

  const getWhatsAppUrl = (whatsappNumber) => {
    if (!whatsappNumber) return "";
    const cleanNumber = whatsappNumber.replace(/[^\d]/g, "");
    return `https://wa.me/${cleanNumber}`;
  };

  const contactMethods = [
    {
      id: "email",
      icon: Mail,
      title: "Email",
      displayValue: email,
      href: `mailto:${email}`,
      ariaLabel: `Send email to ${email}`,
      note: "Preferred for project inquiries",
      show: true,
    },
    {
      id: "phone",
      icon: Phone,
      title: "Phone",
      displayValue: formatPhoneDisplay(phone),
      href: `tel:${phone}`,
      ariaLabel: `Call ${formatPhoneDisplay(phone)}`,
      note: "Direct voice call",
      show: true,
    },
    {
      id: "whatsapp",
      icon: MessageCircle,
      title: "WhatsApp",
      displayValue: formatPhoneDisplay(whatsapp),
      href: getWhatsAppUrl(whatsapp),
      ariaLabel: `Message on WhatsApp ${formatPhoneDisplay(whatsapp)}`,
      note: "Quick chat & async updates",
      external: true,
      show: !!whatsapp,
    },
  ].filter((method) => method.show);

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 px-4"
      aria-labelledby="contact-heading"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Invitation */}
          <Motion.div
            className="lg:col-span-5 space-y-5"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="editorial-kicker text-primary block">
              06 / Correspondence
            </span>
            <h2
              id="contact-heading"
              className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-tight text-foreground font-normal"
            >
              Let&apos;s build{" "}
              <span className="italic text-primary">something lasting.</span>
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              Available for frontend engineering, full-stack product builds, and
              thoughtful collaborations. Reach out through any channel below.
            </p>
          </Motion.div>

          {/* Right Contact Channels */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {contactMethods.map((method, index) => {
              const IconComponent = method.icon;

              return (
                <Motion.a
                  key={method.id}
                  href={method.href}
                  target={method.external ? "_blank" : undefined}
                  rel={method.external ? "noopener noreferrer" : undefined}
                  aria-label={method.ariaLabel}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group rounded-2xl border border-border/80 bg-card/70 hover:bg-card hover:border-primary/50 p-6 flex flex-col justify-between gap-6 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-10 w-10 rounded-full border border-border bg-background flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors">
                      <IconComponent className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-1">
                      {method.title}
                    </div>
                    <div className="text-sm sm:text-base font-medium text-foreground break-all group-hover:text-primary transition-colors">
                      {method.displayValue}
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      {method.note}
                    </p>
                  </div>
                </Motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
