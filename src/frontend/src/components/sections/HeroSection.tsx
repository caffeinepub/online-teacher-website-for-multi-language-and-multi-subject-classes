import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BookOpen, Globe, Users } from 'lucide-react';

export function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const highlights = [
    { icon: Globe, text: 'Multiple Languages' },
    { icon: BookOpen, text: 'Various Subjects' },
    { icon: Users, text: 'Personalized Learning' },
  ];

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-muted/50 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-balance">
                Learn Online in <span className="text-primary">Your Language</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Expert online tutoring in Hindi, Kannada, and English. Personalized lessons tailored to your learning
                style and pace.
              </p>
            </div>

            {/* Highlights */}
            <div className="flex flex-wrap gap-4">
              {highlights.map((item, index) => (
                <Card key={index} className="flex items-center gap-3 px-4 py-3 bg-card/50 border-primary/20">
                  <item.icon className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">{item.text}</span>
                </Card>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4">
              <Button size="lg" onClick={scrollToContact} className="text-base">
                Book a Free Class
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  const element = document.getElementById('about');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-base"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/assets/generated/teacher-hero.dim_1600x900.png"
                alt="Online learning illustration with books and languages"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
