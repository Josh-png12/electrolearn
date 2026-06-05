export interface Project {
  id: string;
  title: string;
  description: string;
  steps: string[];
  simulatorUrl?: string;
  imageUrl: string;
  difficulty?: 'Básico' | 'Intermedio' | 'Avanzado';
  tiempo?: string;
  materia?: string;
  components?: string[];
  concepts?: string[];
  commonErrors?: string[];
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  projects: Project[];
}

export const mockData: Subject[] = [
  {
    id: "electronica",
    name: "Electrónica Básica",
    description: "Aprende los fundamentos de la electricidad, componentes pasivos y activos, y cómo diseñar tus primeros circuitos analógicos paso a paso.",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
    projects: [
      {
        id: "led-resistencia",
        title: "LED con Resistencia",
        description: "Comprende cómo limitar la corriente en un circuito para evitar dañar un diodo emisor de luz (LED).",
        imageUrl: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?q=80&w=800&auto=format&fit=crop",
        difficulty: "Básico",
        tiempo: "20 min",
        materia: "Electrónica Básica",
        components: ["LED color a elección", "Resistencia 220Ω", "Fuente de alimentación 5V", "Breadboard", "Cables jumper"],
        concepts: ["LED", "Resistencia limitadora", "Ley de Ohm básica", "Polaridad", "Circuito cerrado"],
        commonErrors: [
          "Invertir el ánodo y cátodo del LED — el pin largo es el positivo (ánodo)",
          "No usar resistencia — el LED se quema instantáneamente sin ella",
          "Usar un voltaje demasiado alto sin recalcular la resistencia adecuada"
        ],
        steps: [
          "Identifica la polaridad del LED: el pin largo es el ánodo (+) y el corto el cátodo (-).",
          "Conecta el cátodo del LED al riel de tierra (GND) en la protoboard.",
          "Selecciona una resistencia de 220Ω (Rojo, Rojo, Marrón, Dorado) para limitar la corriente.",
          "Conecta un extremo de la resistencia de 220Ω al ánodo del LED.",
          "Conecta el otro extremo de la resistencia al terminal positivo de tu fuente de poder (ej. 5V).",
          "Enciende la fuente de poder y verifica que el LED ilumine correctamente sin sobrecalentarse."
        ],
        simulatorUrl: "https://www.tinkercad.com/embed/eZ5Dgiuv4DA?editbtn=1"
      },
      {
        id: "divisor-voltaje",
        title: "Divisor de Voltaje",
        description: "Construye un circuito capaz de reducir el voltaje utilizando proporciones de resistencia.",
        imageUrl: "https://images.unsplash.com/photo-1600109968840-77112002cd10?q=80&w=800&auto=format&fit=crop",
        difficulty: "Básico",
        tiempo: "25 min",
        materia: "Electrónica Básica",
        components: ["2x Resistencia 10kΩ", "Fuente de alimentación 9V", "Multímetro", "Breadboard", "Cables jumper"],
        concepts: ["Divisor de voltaje", "Resistencias en serie", "Ley de Ohm", "Nodo de tensión"],
        commonErrors: [
          "Usar resistencias de diferentes valores sin recalcular la tensión de salida esperada",
          "No poner el multímetro en modo voltaje (V) — puede dañarse si se pone en modo corriente",
          "Confundir los terminales positivo y negativo de la fuente de alimentación"
        ],
        steps: [
          "Reúne dos resistencias: R1 de 10kΩ (Marrón, Negro, Naranja) y R2 de 10kΩ.",
          "Conecta un extremo de R1 a la fuente de alimentación (9V).",
          "Conecta el otro extremo de R1 a un nodo común (punto medio).",
          "Conecta un extremo de R2 a este mismo nodo común.",
          "Conecta el otro extremo de R2 a la conexión de tierra (GND).",
          "Usa un multímetro para medir el voltaje en el nodo común; deberías obtener exactamente la mitad del voltaje de entrada (4.5V)."
        ],
        simulatorUrl: "https://www.tinkercad.com/embed/eZ5Dgiuv4DA?editbtn=1"
      },
      {
        id: "encender-led-basico",
        title: "Encender un LED con Arduino — Primer Proyecto",
        description: "El proyecto perfecto para empezar. Aprende a controlar un LED desde Arduino, entiende la resistencia limitadora y escribe tu primer código en C++.",
        imageUrl: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?q=80&w=800&auto=format&fit=crop",
        difficulty: "Básico",
        tiempo: "15 min",
        materia: "Electrónica Básica",
        components: ["Arduino Uno", "LED color a elección", "Resistencia 220Ω", "Breadboard", "Cable USB"],
        concepts: ["LED", "Resistencia limitadora", "pinMode()", "digitalWrite()", "delay()", "Ley de Ohm básica"],
        commonErrors: [
          "Conectar el LED sin resistencia — se quema al instante",
          "Invertir el ánodo y cátodo del LED — no enciende",
          "Olvidar el GND — el circuito no se completa"
        ],
        steps: [
          "Conectar la resistencia de 220Ω al pin 13 del Arduino",
          "Conectar el ánodo del LED a la resistencia",
          "Conectar el cátodo del LED al GND del Arduino",
          "Escribir el código Blink en el simulador",
          "Simular y verificar que el LED parpadea cada segundo",
          "Cambiar el delay() y observar el cambio de velocidad"
        ],
        simulatorUrl: "https://www.tinkercad.com/embed/0KE5W8YT1tC"
      }
    ]
  },
  {
    id: "arduino",
    name: "Arduino para Principiantes",
    description: "Iníciate en el mundo de los microcontroladores programando tu placa Arduino para interactuar con el entorno.",
    imageUrl: "https://images.unsplash.com/photo-1553406830-ef2513450d76?q=80&w=800&auto=format&fit=crop",
    projects: [
      {
        id: "led-parpadeante",
        title: "LED Parpadeante (Blink)",
        description: "El 'Hola Mundo' de Arduino. Escribe tu primer programa para encender y apagar un LED rítmicamente.",
        imageUrl: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?q=80&w=800&auto=format&fit=crop",
        difficulty: "Básico",
        tiempo: "20 min",
        materia: "Arduino",
        components: ["Arduino Uno", "LED", "Resistencia 220Ω", "Breadboard", "Cables jumper", "Cable USB"],
        concepts: ["digitalWrite()", "delay()", "pinMode()", "OUTPUT", "loop()"],
        commonErrors: [
          "Olvidar pinMode(13, OUTPUT) en setup() — el LED no responde",
          "Conectar el LED sin resistencia — se daña el pin del Arduino",
          "Usar un delay muy pequeño como 10ms — el parpadeo es imperceptible para el ojo"
        ],
        steps: [
          "Conecta el ánodo de un LED al pin digital 13 de la placa Arduino.",
          "Conecta una resistencia de 220Ω entre el cátodo del LED y el pin GND cercano.",
          "Abre el IDE de Arduino y escribe la función setup() declarando el pin 13 como OUTPUT (pinMode(13, OUTPUT)).",
          "En la función loop(), usa digitalWrite(13, HIGH) para encender el LED.",
          "Añade un delay(1000) para esperar un segundo.",
          "Apaga el LED con digitalWrite(13, LOW) y añade otro delay(1000) antes de subir el código."
        ],
        simulatorUrl: "https://www.tinkercad.com/embed/eZ5Dgiuv4DA?editbtn=1"
      },
      {
        id: "lector-potenciometro",
        title: "Lector de Potenciómetro",
        description: "Aprende a leer señales analógicas, convirtiendo la posición física de un potenciómetro en datos numéricos.",
        imageUrl: "https://images.unsplash.com/photo-1620283085439-39620a1e21c4?q=80&w=800&auto=format&fit=crop",
        difficulty: "Intermedio",
        tiempo: "35 min",
        materia: "Arduino",
        components: ["Arduino Uno", "Potenciómetro 10kΩ", "Breadboard", "Cables jumper", "Cable USB"],
        concepts: ["analogRead()", "Serial.begin()", "Serial.println()", "Señales analógicas", "0-1023"],
        commonErrors: [
          "No inicializar Serial.begin(9600) en setup() — el monitor serial no muestra nada",
          "Confundir el pin wiper (central) con los extremos del potenciómetro",
          "Abrir el monitor serial con un baud rate diferente al declarado en el código"
        ],
        steps: [
          "Identifica los tres pines del potenciómetro de 10kΩ (extremos e izquierdo/derecho, pin central wiper).",
          "Conecta el pin izquierdo del potenciómetro a la terminal 5V del Arduino.",
          "Conecta el pin derecho a la terminal GND del Arduino.",
          "Conecta el pin central (wiper) al pin analógico A0 del Arduino.",
          "En el IDE, usa Serial.begin(9600) en el setup() para iniciar la comunicación serial.",
          "En el loop(), usa analogRead(A0) para obtener un valor entre 0 y 1023, y muéstralo con Serial.println()."
        ],
        simulatorUrl: "https://www.tinkercad.com/embed/eZ5Dgiuv4DA?editbtn=1"
      },
      {
        id: "sensor-ldr-arduino",
        title: "Sensor de Luz con LDR y Arduino",
        description: "Aprende a usar un sensor LDR para medir la intensidad de luz y controlar un LED automáticamente según el ambiente.",
        imageUrl: "https://images.unsplash.com/photo-1620283085439-39620a1e21c4?q=80&w=800&auto=format&fit=crop",
        difficulty: "Intermedio",
        tiempo: "45 min",
        materia: "Arduino",
        components: ["Arduino Uno", "LDR", "Resistencia 10kΩ", "LED", "Resistencia 220Ω", "Breadboard", "Cables jumper"],
        concepts: ["Señales analógicas", "analogRead()", "analogWrite()", "Divisor de voltaje", "PWM"],
        commonErrors: [
          "Confundir el ánodo y cátodo del LED — el lado largo es positivo",
          "No usar resistencia con el LED — se quema inmediatamente",
          "Olvidar el divisor de voltaje con el LDR — la lectura analógica no funciona correctamente"
        ],
        steps: [
          "Identificar los pines del Arduino y el LDR",
          "Conectar el LDR al pin analógico A0 con divisor de voltaje",
          "Conectar el LED al pin digital 9 con resistencia",
          "Cargar el código en el simulador y verificar conexiones",
          "Simular el circuito variando la luz del LDR",
          "Documentar los valores obtenidos en el monitor serial"
        ],
        simulatorUrl: "https://www.tinkercad.com/embed/iJzitNsx5VT?editbtn=1"
      },
      {
        id: "led-rgb-arduino",
        title: "LED RGB con Arduino — Control de Colores",
        description: "Controla los tres colores de un LED RGB para crear cualquier color mezclando rojo, verde y azul mediante señales PWM desde Arduino.",
        imageUrl: "https://images.unsplash.com/photo-1563209259-79f26b4c9a91?q=80&w=800&auto=format&fit=crop",
        difficulty: "Básico",
        tiempo: "30 min",
        materia: "Arduino",
        components: ["Arduino Uno", "LED RGB cátodo común", "3x Resistencia 220Ω", "Breadboard", "Cables jumper"],
        concepts: ["PWM", "digitalWrite()", "analogWrite()", "Mezcla de colores RGB", "LED cátodo común vs ánodo común"],
        commonErrors: [
          "Usar LED de ánodo común en lugar de cátodo común — los colores se invierten",
          "No poner resistencia en cada pin de color — daña el LED RGB",
          "Confundir los pines R, G, B del LED — los colores no salen correctos"
        ],
        steps: [
          "Identificar los 4 pines del LED RGB (R, G, B y GND)",
          "Conectar cada pin de color a los pines 9, 10 y 11 del Arduino",
          "Agregar resistencia de 220Ω a cada pin de color",
          "Cargar el código y verificar que cada color enciende",
          "Modificar los valores PWM para crear colores personalizados",
          "Crear una secuencia de colores automática con delay()"
        ],
        simulatorUrl: "https://www.tinkercad.com/embed/dg1Iq5A88LU?editbtn=1"
      },
      {
        id: "matriz-led-8x8",
        title: "Matriz de LEDs 8x8 con Arduino",
        description: "Controla una matriz de 64 LEDs para mostrar patrones, letras y animaciones simples usando multiplexación de filas y columnas.",
        imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
        difficulty: "Avanzado",
        tiempo: "90 min",
        materia: "Arduino",
        components: ["Arduino Uno", "Matriz LED 8x8", "8x Resistencia 220Ω", "Breadboard", "Cables jumper"],
        concepts: ["Multiplexación", "Arrays en C++", "Persistencia visual", "Matrices bidimensionales"],
        commonErrors: [
          "Confundir filas y columnas de la matriz — el patrón se muestra girado o incorrecto",
          "Olvidar resistencias — se queman los LEDs de la matriz",
          "No respetar el tiempo de multiplexación — parpadeo visible en los LEDs"
        ],
        steps: [
          "Entender el concepto de multiplexación de LEDs",
          "Identificar los pines de filas y columnas de la matriz",
          "Conectar las 8 filas a los pines digitales del Arduino",
          "Conectar las 8 columnas con resistencias de 220Ω",
          "Cargar el código de prueba y verificar cada LED",
          "Crear un patrón personalizado modificando el array de datos"
        ],
        simulatorUrl: "https://www.tinkercad.com/embed/fdUOEmyjia7?editbtn=1"
      }
    ]
  }
];

export function getSubject(slug: string): Subject | undefined {
  return mockData.find(s => s.id === slug);
}

export function findProjectById(projectId: string): { subject: Subject, project: Project } | undefined {
  for (const subject of mockData) {
    const project = subject.projects.find(p => p.id === projectId);
    if (project) {
      return { subject, project };
    }
  }
  return undefined;
}
