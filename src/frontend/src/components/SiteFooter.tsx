import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

export function SiteFooter() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const footerLinks = [
    { label: 'About', id: 'about' },
    { label: 'Languages', id: 'languages' },
    { label: 'Subjects', id: 'subjects' },
    { label: 'FAQ', id: 'faq' },
  ];

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img
                src="/assets/generated/teacher-logo.dim_512x512.png"
                alt="Online Teacher Logo"
                className="h-10 w-10 object-contain"
              />
              <span className="font-semibold text-lg">Online Learning</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Quality online education in multiple languages. Learn at your own pace with personalized attention.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              {footerLinks.map((link) => (
                <Button
                  key={link.id}
                  variant="link"
                  onClick={() => scrollToSection(link.id)}
                  className="justify-start px-0 h-auto text-sm text-muted-foreground hover:text-foreground"
                >
                  {link.label}
                </Button>
              ))}
            </nav>
          </div>

          {/* Contact CTA */}
          <div>
            <h4 className="font-semibold mb-4">Get Started</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Ready to begin your learning journey? Book a class today!
            </p>
            <Button onClick={() => scrollToSection('contact')}>Contact Me</Button>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-1 flex-wrap">
            © 2026. Built with <Heart className="h-4 w-4 text-destructive fill-destructive" /> using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
