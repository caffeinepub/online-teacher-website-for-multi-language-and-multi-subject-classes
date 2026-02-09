import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTeacherProfile } from '@/hooks/useTeacherProfile';
import { Skeleton } from '@/components/ui/skeleton';
import { BookOpen, Calculator, Globe2, Microscope, Palette, Music } from 'lucide-react';

export function SubjectsSection() {
  const { data: profile, isLoading } = useTeacherProfile();

  const subjectIcons: Record<string, any> = {
    Mathematics: Calculator,
    Science: Microscope,
    English: BookOpen,
    Geography: Globe2,
    Art: Palette,
    Music: Music,
  };

  const getSubjectIcon = (subject: string) => {
    const Icon = subjectIcons[subject] || BookOpen;
    return Icon;
  };

  return (
    <section id="subjects" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">Subjects I Teach</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tutoring across multiple subjects, tailored to your curriculum and learning goals.
            </p>
            <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-6 w-32" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-4 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {profile?.subjects.map((subject) => {
                const Icon = getSubjectIcon(subject);
                return (
                  <Card key={subject} className="hover:shadow-lg transition-shadow border-2 hover:border-primary/50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        {subject}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Expert tutoring with personalized lesson plans and practice materials.
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
