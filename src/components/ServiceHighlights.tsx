"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Printer,
  Car,
  Magnet,
  Map,
  Shirt,
  Scissors,
} from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ServiceCard = ({
  title,
  description,
  icon = <Printer className="h-8 w-8" />,
}: ServiceCardProps) => {
  return (
    <Card className="bg-white overflow-hidden transition-all duration-300 hover:shadow-lg border border-gray-100 h-full flex flex-col">
      <CardHeader className="pb-2">
        <div className="text-primary mb-2">{icon}</div>
        <CardTitle className="text-xl font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription className="text-gray-600">
          {description}
        </CardDescription>
      </CardContent>
      <CardFooter className="pt-2">
        <Button
          variant="ghost"
          className="p-0 h-auto text-primary font-medium group flex items-center"
        >
          Learn more
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </CardFooter>
    </Card>
  );
};

const ServiceHighlights = () => {
  const services = [
    {
      title: "Business Cards",
      description:
        "Premium quality business cards that make a lasting impression with custom finishes and premium paper options.",
      icon: <Printer className="h-8 w-8" />,
    },
    {
      title: "Auto & Window Signs",
      description:
        "High-visibility signage for vehicles and storefronts that capture attention and boost your brand presence.",
      icon: <Car className="h-8 w-8" />,
    },
    {
      title: "Magnetic Signs",
      description:
        "Versatile magnetic signage solutions perfect for temporary promotions or vehicle advertising that can be easily applied and removed.",
      icon: <Magnet className="h-8 w-8" />,
    },
    {
      title: "Road Signs",
      description:
        "Durable, weather-resistant road signs designed for maximum visibility and compliance with local regulations.",
      icon: <Map className="h-8 w-8" />,
    },
    {
      title: "T-shirts & Hoodies",
      description:
        "Custom apparel printing with vibrant, long-lasting designs on high-quality garments for individuals or bulk orders.",
      icon: <Shirt className="h-8 w-8" />,
    },
    {
      title: "Embroidery",
      description:
        "Professional embroidery services that add a premium touch to apparel, caps, and accessories with precise stitching and rich detail.",
      icon: <Scissors className="h-8 w-8" />,
    },
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Premium Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer a comprehensive range of high-quality printing services
            tailored to meet your business needs with exceptional attention to
            detail.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceHighlights;
