import { Card, CardContent } from '@/components/ui/card';
import { useTeacherProfile } from '@/hooks/useTeacherProfile';
import { Skeleton } from '@/components/ui/skeleton';

export function AboutSection() {
  const { data: profile, isLoading } = useTeacherProfile();

  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">About Your Teacher</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <Card className="border-2">
            <CardContent className="p-8 md:p-12">
              {isLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-8 w-48" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-2">{profile?.name}</h3>
                    <div className="w-12 h-1 bg-primary rounded-full" />
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">{profile?.bio}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
