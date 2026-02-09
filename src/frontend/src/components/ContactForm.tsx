import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useSubmitBookingRequest } from '@/hooks/useSubmitBookingRequest';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    preferredLanguage: '',
    subject: '',
    message: '',
    preferredTime: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const { mutate: submitBooking, isPending, isSuccess } = useSubmitBookingRequest();

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    if (formData.email.trim().length < 5 || !formData.email.includes('@')) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.preferredLanguage) {
      newErrors.preferredLanguage = 'Please select a preferred language';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Please enter a subject';
    }

    if (formData.message.trim().length < 15) {
      newErrors.message = 'Message must be at least 15 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    submitBooking(
      {
        name: formData.name.trim(),
        email: formData.email.trim(),
        preferredLanguage: formData.preferredLanguage,
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        preferredTime: formData.preferredTime.trim() || undefined,
        timestamp: BigInt(Date.now() * 1000000),
      },
      {
        onSuccess: () => {
          toast.success('Booking request submitted successfully! I will contact you soon.');
          setFormData({
            name: '',
            email: '',
            preferredLanguage: '',
            subject: '',
            message: '',
            preferredTime: '',
          });
          setErrors({});
        },
        onError: (error: any) => {
          toast.error(error?.message || 'Failed to submit booking request. Please try again.');
        },
      }
    );
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  if (isSuccess) {
    return (
      <Card className="border-2 border-primary/20">
        <CardContent className="p-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <CheckCircle2 className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h3 className="text-2xl font-semibold mb-2">Request Submitted!</h3>
          <p className="text-muted-foreground mb-6">
            Thank you for your interest. I will review your request and get back to you within 24 hours.
          </p>
          <Button
            onClick={() => {
              window.location.reload();
            }}
          >
            Submit Another Request
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-2">
      <CardHeader>
        <CardTitle>Contact Information</CardTitle>
        <CardDescription>Fill in your details and I will get back to you soon.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={errors.name ? 'border-destructive' : ''}
            />
            {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">
              Email Address <span className="text-destructive">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className={errors.email ? 'border-destructive' : ''}
            />
            {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
          </div>

          {/* Preferred Language */}
          <div className="space-y-2">
            <Label htmlFor="preferredLanguage">
              Preferred Language <span className="text-destructive">*</span>
            </Label>
            <Select value={formData.preferredLanguage} onValueChange={(value) => handleChange('preferredLanguage', value)}>
              <SelectTrigger id="preferredLanguage" className={errors.preferredLanguage ? 'border-destructive' : ''}>
                <SelectValue placeholder="Select a language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Hindi">Hindi</SelectItem>
                <SelectItem value="Kannada">Kannada</SelectItem>
                <SelectItem value="English">English</SelectItem>
              </SelectContent>
            </Select>
            {errors.preferredLanguage && <p className="text-sm text-destructive">{errors.preferredLanguage}</p>}
          </div>

          {/* Subject */}
          <div className="space-y-2">
            <Label htmlFor="subject">
              Subject of Interest <span className="text-destructive">*</span>
            </Label>
            <Input
              id="subject"
              type="text"
              placeholder="e.g., Mathematics, Science, English"
              value={formData.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              className={errors.subject ? 'border-destructive' : ''}
            />
            {errors.subject && <p className="text-sm text-destructive">{errors.subject}</p>}
          </div>

          {/* Preferred Time */}
          <div className="space-y-2">
            <Label htmlFor="preferredTime">Preferred Time (Optional)</Label>
            <Input
              id="preferredTime"
              type="text"
              placeholder="e.g., Weekday evenings, Saturday mornings"
              value={formData.preferredTime}
              onChange={(e) => handleChange('preferredTime', e.target.value)}
            />
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message">
              Message <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="message"
              placeholder="Tell me about your learning goals, current level, and any specific requirements..."
              rows={5}
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              className={errors.message ? 'border-destructive' : ''}
            />
            {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
          </div>

          {/* Submit Button */}
          <Button type="submit" size="lg" className="w-full" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              'Submit Booking Request'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
