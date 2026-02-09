import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function FaqSection() {
  const faqs = [
    {
      question: 'What languages do you teach in?',
      answer:
        'I offer classes in Hindi, Kannada, and English. You can choose the language you are most comfortable learning in, and I will conduct the entire session in that language.',
    },
    {
      question: 'How do online classes work?',
      answer:
        'Classes are conducted via video call using popular platforms. You will need a stable internet connection, a device with a camera and microphone, and a quiet space to learn. I will share materials and resources digitally.',
    },
    {
      question: 'What subjects do you cover?',
      answer:
        'I teach a variety of subjects tailored to your curriculum and learning goals. Please check the Subjects section above for the complete list, or contact me to discuss specific subject requirements.',
    },
    {
      question: 'How long is each class?',
      answer:
        'Standard classes are typically 60 minutes long, but I can adjust the duration based on your needs and preferences. We can discuss the ideal class length during our initial consultation.',
    },
    {
      question: 'Do you offer trial classes?',
      answer:
        'Yes! I offer a free trial class so you can experience my teaching style and see if it is a good fit for your learning needs. Use the contact form below to book your trial class.',
    },
    {
      question: 'What age groups do you teach?',
      answer:
        'I work with students of all ages, from elementary school to adult learners. My teaching approach is adapted to suit the age and learning level of each student.',
    },
  ];

  return (
    <section id="faq" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about my online teaching services.
            </p>
            <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6 bg-card">
                <AccordionTrigger className="text-left hover:no-underline py-4">
                  <span className="font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
