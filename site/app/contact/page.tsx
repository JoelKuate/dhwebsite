import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/data/site";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-accent">Contact</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
              Parlons de votre projet.
            </h1>
            <p className="mt-4 text-muted">
              Premier échange gratuit et sans engagement. Le plus rapide : réservez directement un
              créneau.
            </p>
            <div className="mt-6">
              <Button href={SITE.rdvUrl}>Prendre rendez-vous</Button>
            </div>
            <p className="mt-8 text-sm text-muted">
              Ou écrivez-nous :{" "}
              <a href={`mailto:${SITE.email}`} className="font-medium text-accent hover:underline">
                {SITE.email}
              </a>
            </p>
          </div>
          <div className="rounded-lg border border-neutral-200 p-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
