import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in">
      <div className="bg-red-500/10 p-4 rounded-full">
        <AlertTriangle className="w-12 h-12 text-red-500" />
      </div>
      <h1 className="text-4xl font-bold text-white">Página no encontrada</h1>
      <p className="text-muted-foreground max-w-md mx-auto text-lg">
        Lo sentimos, no pudimos encontrar la materia o proyecto que estás buscando.
      </p>
      <Link href="/" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary/90 transition-colors">
        Volver al inicio
      </Link>
    </div>
  );
}
