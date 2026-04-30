"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { motion } from "framer-motion";
import { tutorData } from "@/data/tutorData";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input, Textarea } from "@/components/ui/Input";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  classLevel: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  classLevel: "",
  subject: "",
  message: ""
};

export function Contact() {
  const { contact } = tutorData;
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: FormErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[+()\-\s0-9]{7,}$/;

    (Object.keys(values) as Array<keyof FormValues>).forEach((key) => {
      if (!values[key].trim()) nextErrors[key] = contact.validation.required;
    });

    if (values.email && !emailPattern.test(values.email)) nextErrors.email = contact.validation.email;
    if (values.phone && !phonePattern.test(values.phone)) nextErrors.phone = contact.validation.phone;
    if (values.message && values.message.trim().length < 20) nextErrors.message = contact.validation.message;

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  };

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  return (
    <section id="contact" className="section-spacing">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={fadeUp}>
          <p className="section-eyebrow">{contact.eyebrow}</p>
          <h2 className="section-title">{contact.title}</h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-muted">{contact.description}</p>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-8 grid gap-4">
            {contact.contactCards.map((card) => (
              <motion.div key={card.label} variants={fadeUp}>
                <Card>
                  <div className="flex items-center gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-lg bg-brand-50 text-brand-600">
                      <card.icon className="h-5 w-5" aria-hidden />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-muted">{card.label}</p>
                      <p className="mt-1 font-bold text-ink">{card.value}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          <Button href={contact.whatsappHref} variant="secondary" className="mt-6">
            {contact.whatsappLabel}
          </Button>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
          <Card interactive={false}>
            <form className="grid gap-5" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <Input id="name" label={contact.fields.name} placeholder={contact.placeholders.name} value={values.name} error={errors.name} onChange={(event) => updateField("name", event.target.value)} />
                <Input id="email" type="email" label={contact.fields.email} placeholder={contact.placeholders.email} value={values.email} error={errors.email} onChange={(event) => updateField("email", event.target.value)} />
                <Input id="phone" type="tel" label={contact.fields.phone} placeholder={contact.placeholders.phone} value={values.phone} error={errors.phone} onChange={(event) => updateField("phone", event.target.value)} />
                <Input id="classLevel" label={contact.fields.classLevel} placeholder={contact.placeholders.classLevel} value={values.classLevel} error={errors.classLevel} onChange={(event) => updateField("classLevel", event.target.value)} />
              </div>
              <Input id="subject" label={contact.fields.subject} placeholder={contact.placeholders.subject} value={values.subject} error={errors.subject} onChange={(event) => updateField("subject", event.target.value)} />
              <Textarea id="message" label={contact.fields.message} placeholder={contact.placeholders.message} value={values.message} error={errors.message} onChange={(event) => updateField("message", event.target.value)} />
              {submitted ? <p className="rounded-lg bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{contact.successMessage}</p> : null}
              <Button type="submit" className="w-full sm:w-auto">
                <Send size={18} aria-hidden />
                {tutorData.cta.primary}
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
