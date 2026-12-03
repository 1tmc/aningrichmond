import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

const ContactForm = () => {
  return (
    <section className="w-full py-12 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        {/* Heading */}
        <div className="mb-12 text-center">
          <h2 className="icon_underline text-3xl font-bold md:text-4xl">
            Let's Connect
          </h2>
          <p className="mt-4 text-muted-foreground">
            Have a project, opportunity or just want to say hello? Feel free to
            reach out.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-3 md:gap-6">
          {/* Left Contact Details */}
          <div className="flex flex-col justify-center gap-8 md:items-end md:text-right">
            <div className="flex items-start gap-4 md:flex-row-reverse">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <MapPin size={22} />
              </div>
              <div>
                <h3 className="font-semibold">Location</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Amsterdam Nieuw-West, Netherlands
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 md:flex-row-reverse">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <Phone size={22} />
              </div>
              <div>
                <h3 className="font-semibold">Phone</h3>
                <a
                  href="tel:+31659129930"
                  className="mt-1 block text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  +31 6 59129930
                </a>
              </div>
            </div>
          </div>

          {/* Center Profile Image */}
          <div className="order-first flex justify-center md:order-none">
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-primary/20 shadow-xl md:h-80 md:w-80">
              <Image
                src="/antwerp.jpeg"
                alt="Richmond Aning"
                fill
                priority
                sizes="(max-width: 768px) 256px, 320px"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Contact Details */}
          <div className="flex flex-col justify-center gap-8">
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <Mail size={22} />
              </div>
              <div>
                <h3 className="font-semibold">Email</h3>
                <a
                  href="mailto:aningrichmond1@gmail.com"
                  className="mt-1 block break-all text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  aningrichmond1@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <MessageCircle size={22} />
              </div>
              <div>
                <h3 className="font-semibold">WhatsApp</h3>
                <a
                  href="https://wa.me/31659129930"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  +31 6 59129930
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href="mailto:aningrichmond1@gmail.com"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;