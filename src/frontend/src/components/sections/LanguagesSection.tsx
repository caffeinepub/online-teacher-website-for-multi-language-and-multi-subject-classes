import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useTeacherProfile } from '@/hooks/useTeacherProfile';
import { Skeleton } from '@/components/ui/skeleton';
import { Languages } from 'lucide-react';

export function LanguagesSection() {
  const { data: profile, isLoading } = useTeacherProfile();

  const languageDescriptions: Record<string, string> = {
    Hindi: 'Learn Hindi from basics to advanced conversation',
    Kannada: 'Master Kannada with native speaker guidance',
    English: 'Improve your English communication skills',
  };

  return (
    <section id="languages" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">Languages Offered</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose from multiple languages to learn in. All classes are conducted with personalized attention.
            </p>
            <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-6 w-24" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-4 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {profile?.languages.map((language) => (
                <Card key={language} className="hover:shadow-lg transition-shadow border-2 hover:border-primary/50">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Languages className="h-5 w-5 text-primary" />
                        {language}
                      </CardTitle>
                      <Badge variant="secondary">Available</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {languageDescriptions[language] || `Learn ${language} with expert guidance`}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
