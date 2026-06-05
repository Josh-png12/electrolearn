import { Calculator } from "lucide-react";

export default function CalculatorsPage() {
  return (
    <div className="animate-in flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
      <div className="bg-primary/10 p-4 rounded-full">
        <Calculator className="w-12 h-12 text-primary" />
      </div>
      <h1 className="text-4xl font-bold text-white">Calculadoras</h1>
      <p className="text-muted-foreground max-w-md mx-auto text-lg">
        Próximamente agregaremos herramientas de cálculo para tus proyectos de electrónica (Ley de Ohm, Resistencias, etc.).
      </p>
    </div>
  );
}
