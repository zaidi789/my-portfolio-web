"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import * as Yup from "yup";
import axios from "axios";
import confetti from "canvas-confetti";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Facebook,
  Instagram,
  Loader2,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { AnimatedShinyText } from "./ui/animated-shiny-text";
import { Globe } from "@/components/ui/globe";
import { Formik, Form, Field, ErrorMessage } from "formik";

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Confetti celebration effect
  const triggerConfetti = () => {
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 9999,
    };

    function fire(particleRatio: number, opts: any) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });

    fire(0.2, {
      spread: 60,
    });

    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });

    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    });

    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  };

  // Validation schema using Yup
  const validationSchema = Yup.object({
    name: Yup.string()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name must be less than 50 characters")
      .required("Name is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    subject: Yup.string()
      .min(5, "Subject must be at least 5 characters")
      .max(100, "Subject must be less than 100 characters")
      .required("Subject is required"),
    message: Yup.string()
      .min(10, "Message must be at least 10 characters")
      .max(500, "Message must be less than 500 characters")
      .required("Message is required"),
    projectType: Yup.string(),
  });

  // Initial form values
  const initialValues = {
    name: "",
    email: "",
    subject: "",
    message: "",
    projectType: "",
  };

  // Form submission handler
  const handleSubmit = async (
    values: typeof initialValues,
    {
      resetForm,
      setSubmitting,
    }: { resetForm: () => void; setSubmitting: (isSubmitting: boolean) => void }
  ) => {
    try {
      setIsSubmitting(true);

      const response = await axios.post("/api/sendemail", values);

      // Trigger confetti celebration
      triggerConfetti();

      toast("Message Sent Successfully! ✨", {
        description:
          "Thanks for reaching out. I'll get back to you within 24 hours.",
      });
      resetForm();
    } catch (error) {
      console.error("Error sending message:", error);
      let errorMessage = "Something went wrong. Please try again later.";

      if (axios.isAxiosError(error)) {
        // Handle axios-specific errors
        if (error.response?.data?.message) {
          errorMessage = error.response.data.message;
        } else if (error.message) {
          errorMessage = error.message;
        }
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      toast.error("Failed to Send Message");
    } finally {
      setIsSubmitting(false);
      setSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "zaid.rafiq.dev@gmail.com",
      href: "mailto:zaid.rafiq.dev@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+92 302 7924491",
      href: "tel:+923027924491",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "156 Block M, Johar Town, Lahore, Pakistan",
      href: "#",
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/zaidrafiq01",
      color: "hover:text-foreground",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/zaid-rafiq-a6132128a/",
      color: "hover:text-blue-400",
    },
    {
      icon: Facebook,
      label: "Facebook",
      href: "https://www.facebook.com/zaid.rafiq.568",
      color: "hover:text-blue-500",
    },
    {
      icon: Instagram,
      label: "Instagram",
      href: "https://www.instagram.com/zaidi789",
      color: "hover:text-pink-400",
    },
  ];

  const projectTypes = [
    "React Native app (iOS & Android)",
    "Multi-app / multi-role product (e.g. POS, field, staff)",
    "New mobile product from scratch",
    "Features & integrations on an existing app",
    "Performance, release & store readiness",
    "Web admin / portal with mobile product",
    "Consulting or code review",
    "Other",
  ];

  return (
    <section
      id="contact"
      className="relative flex items-center justify-center py-20 lg:py-24 px-4 lg:px-8 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 tech-grid opacity-10" />

      <div className="w-full relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <AnimatedShinyText className="text-4xl md:text-5xl font-bold mb-6">
            Let's Build Something Amazing
          </AnimatedShinyText>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-[1600px] mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <Card className="glass p-8">
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({
                  values,
                  errors,
                  touched,
                  setFieldValue,
                  isSubmitting,
                }: {
                  values: any;
                  errors: any;
                  touched: any;
                  setFieldValue: (field: string, value: any) => void;
                  isSubmitting: boolean;
                }) => (
                  <Form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium">
                          Your Name *
                        </label>
                        <Field
                          as={Input}
                          id="name"
                          name="name"
                          placeholder="John Doe"
                          className={`glass ${
                            errors.name && touched.name
                              ? "border-destructive"
                              : ""
                          }`}
                        />
                        <ErrorMessage
                          name="name"
                          component="div"
                          className="text-sm text-destructive"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium">
                          Email Address *
                        </label>
                        <Field
                          as={Input}
                          id="email"
                          name="email"
                          type="email"
                          placeholder="john@example.com"
                          className={`glass ${
                            errors.email && touched.email
                              ? "border-destructive"
                              : ""
                          }`}
                        />
                        <ErrorMessage
                          name="email"
                          component="div"
                          className="text-sm text-destructive"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="projectType"
                        className="text-sm font-medium"
                      >
                        Project Type
                      </label>
                      <Select
                        value={values.projectType}
                        onValueChange={(value) =>
                          setFieldValue("projectType", value)
                        }
                      >
                        <SelectTrigger className="glass w-full">
                          <SelectValue placeholder="Select Project Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {projectTypes.map((project, index) => (
                              <SelectItem key={index} value={project}>
                                {project}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <ErrorMessage
                        name="projectType"
                        component="div"
                        className="text-sm text-destructive"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium">
                        Subject *
                      </label>
                      <Field
                        as={Input}
                        id="subject"
                        name="subject"
                        placeholder="Let's discuss your project"
                        className={`glass ${
                          errors.subject && touched.subject
                            ? "border-destructive"
                            : ""
                        }`}
                      />
                      <ErrorMessage
                        name="subject"
                        component="div"
                        className="text-sm text-destructive"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Message *
                      </label>
                      <Field
                        as={Textarea}
                        id="message"
                        name="message"
                        placeholder="Tell me about your project, timeline, and requirements..."
                        rows={6}
                        className={`glass resize-none ${
                          errors.message && touched.message
                            ? "border-destructive"
                            : ""
                        }`}
                      />
                      <ErrorMessage
                        name="message"
                        component="div"
                        className="text-sm text-destructive"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <Button
                        type="submit"
                        variant="default"
                        size="lg"
                        className="group flex-1"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </div>
                  </Form>
                )}
              </Formik>

              {/* Additional Info */}
              <div className="mt-8 pt-6 border-t border-border/50 space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    Usually responds within 24 hours
                  </Badge>
                  <Badge variant="secondary">Free consultation available</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  I'm currently available for new projects and would love to
                  hear about your ideas. Whether you need a complete solution or
                  just want to bounce ideas around, I'm here to help.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={`inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-background/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors ${social.color}`}
                    >
                      <social.icon className="w-3.5 h-3.5" />
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Right Column - Direct Contact & Globe */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.5, ease: "easeOut" }}
            className="flex flex-col justify-between gap-6"
          >
            <div className="grid sm:grid-cols-3 gap-3">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="rounded-xl border border-border/60 bg-card/70 p-4 hover:border-primary/40 transition-colors flex flex-col gap-1.5"
                >
                  <div className="flex items-center gap-2 text-primary">
                    <info.icon className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      {info.label}
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-foreground truncate">
                    {info.value}
                  </span>
                </a>
              ))}
            </div>

            <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] lg:min-h-[420px] flex items-center justify-center">
              <Globe />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
