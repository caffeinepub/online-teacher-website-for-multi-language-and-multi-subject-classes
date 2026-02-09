import { ContactForm } from '../ContactForm';

export function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">Book a Class</h2>
            <p className="text-lg text-muted-foreground">
              Ready to start learning? Fill out the form below and I will get back to you within 24 hours to schedule
              your first class.
            </p>
            <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
