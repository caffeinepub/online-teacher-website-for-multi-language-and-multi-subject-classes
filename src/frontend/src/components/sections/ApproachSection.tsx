import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export function ApproachSection() {
  const approaches = [
    {
      title: 'Personalized Learning',
      description: 'Every student learns differently. I adapt my teaching style to match your unique needs and pace.',
    },
    {
      title: 'Interactive Sessions',
      description:
        'Engaging online classes with real-time interaction, practice exercises, and immediate feedback.',
    },
    {
      title: 'Flexible Scheduling',
      description: 'Choose class times that work for you. Learn at your convenience with flexible booking options.',
    },
    {
      title: 'Progress Tracking',
      description: 'Regular assessments and feedback to help you track your improvement and achieve your goals.',
    },
  ];

  return (
    <section id="approach" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">My Teaching Approach</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A student-centered methodology focused on understanding, practice, and real-world application.
            </p>
            <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {approaches.map((approach, index) => (
              <Card key={index} className="border-2">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-lg">{approach.title}</h4>
                      <p className="text-muted-foreground">{approach.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
