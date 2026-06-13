import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-accent">Erreur 404</p>
      <h1 className="mt-3 text-4xl font-extrabold">Cette page n&apos;existe pas.</h1>
      <p className="mt-3 max-w-md text-muted">
        Le lien est peut-être obsolète, ou la page a été déplacée.
      </p>
      <div className="mt-6">
        <Button href="/" variant="dark">
          Retour à l&apos;accueil
        </Button>
      </div>
    </div>
  );
}
