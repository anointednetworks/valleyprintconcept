"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Mail } from "lucide-react";

interface NewsletterSubscriptionProps {
  title?: string;
  description?: string;
  buttonText?: string;
}

export default function NewsletterSubscription({
  title = "Stay Updated",
  description = "Subscribe to our newsletter for the latest offers, design inspirations, and printing tips.",
  buttonText = "Subscribe Now",
}: NewsletterSubscriptionProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically handle the form submission to your backend
    // For now, we'll just show a success message
    setIsSubmitted(true);
  };

  return (
    <section className="w-full py-12 bg-background">
      <div className="container px-4 md:px-6 mx-auto max-w-5xl">
        <Card className="border-0 shadow-md bg-card/50 backdrop-blur-sm">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-3xl font-bold tracking-tight mb-2">
              {title}
            </CardTitle>
            <CardDescription className="text-muted-foreground max-w-2xl mx-auto">
              {description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!isSubmitted ? (
              <form
                onSubmit={handleSubmit}
                className="space-y-4 md:space-y-0 md:flex md:gap-4 max-w-xl mx-auto"
              >
                <div className="flex-1">
                  <Input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full"
                    required
                  />
                </div>
                <div className="flex-1">
                  <Input
                    type="email"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full"
                    required
                  />
                </div>
                <Button type="submit" className="w-full md:w-auto">
                  <Mail className="mr-2 h-4 w-4" />
                  {buttonText}
                </Button>
              </form>
            ) : (
              <div className="text-center py-4">
                <h3 className="text-xl font-medium text-primary mb-2">
                  Thank you for subscribing!
                </h3>
                <p className="text-muted-foreground">
                  We've sent a confirmation email to {email}. Please check your
                  inbox to complete your subscription.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
