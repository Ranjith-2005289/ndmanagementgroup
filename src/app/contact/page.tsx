import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactDetails } from "@/components/contact/ContactDetails";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Contact ND Management for manpower supply, recruitment and commercial services. Call +91 93532 44942, email info@ndmanagementgroup.com, or visit Mittal Towers, MG Road, Bengaluru.",
  path: "/contact",
});

function FormSkeleton() {
  return <div className="card h-[46rem] animate-pulse bg-white" aria-hidden />;
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's discuss your requirements"
        description="Tell us what you need, whether it is staff for a department, a recruitment drive or a supply requirement. Our team will respond to every enquiry."
        crumb={{ name: "Contact Us", path: "/contact" }}
      />
      <Section tone="surface" labelledBy="form-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Suspense fallback={<FormSkeleton />}>
              <ContactForm />
            </Suspense>
          </div>
          <aside className="lg:col-span-5" aria-label="Contact details">
            <h2 className="mb-6 text-h3">Reach us directly</h2>
            <ContactDetails />
          </aside>
        </div>
      </Section>
    </>
  );
}
