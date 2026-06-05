export interface QuizQuestion {
  q: string;
  options: [string, string, string, string];
  correct: number; // 0-based index
}

export const quizData: Record<string, QuizQuestion[]> = {
  "encender-led-basico": [
    {
      q: "¿Cuál es la función de la resistencia en este circuito?",
      options: [
        "Amplificar la corriente hacia el LED",
        "Limitar la corriente para no quemar el LED",
        "Invertir la polaridad del LED",
        "Almacenar energía temporalmente",
      ],
      correct: 1,
    },
    {
      q: "¿Qué terminal del LED (más largo) conectas al lado positivo?",
      options: ["Cátodo", "Ánodo", "Base", "Colector"],
      correct: 1,
    },
    {
      q: "Si el LED no enciende, ¿cuál es la causa más probable?",
      options: [
        "La resistencia tiene demasiada potencia",
        "El LED está conectado al revés (polaridad inversa)",
        "El breadboard está fundido",
        "Falta de condensador",
      ],
      correct: 1,
    },
  ],

  "divisor-voltaje": [
    {
      q: "¿Qué determina el voltaje de salida en un divisor resistivo?",
      options: [
        "Sólo el valor de la resistencia superior",
        "La relación entre las dos resistencias",
        "El color del cable",
        "La temperatura ambiente",
      ],
      correct: 1,
    },
    {
      q: "Con R1 = 10kΩ y R2 = 10kΩ a 5V, ¿cuál es Vout?",
      options: ["5V", "0V", "2.5V", "1.25V"],
      correct: 2,
    },
    {
      q: "¿Para qué sirve el divisor de voltaje en proyectos Arduino?",
      options: [
        "Aumentar la corriente del circuito",
        "Adaptar señales de 5V a niveles seguros",
        "Convertir AC en DC",
        "Programar el microcontrolador",
      ],
      correct: 1,
    },
  ],

  "ley-ohm": [
    {
      q: "Si V = 9V y R = 470Ω, ¿cuánta corriente fluye?",
      options: ["~19 mA", "~9 mA", "~47 mA", "~2 mA"],
      correct: 0,
    },
    {
      q: "¿Qué fórmula expresa la Ley de Ohm?",
      options: ["V = I + R", "V = I × R", "V = I / R", "V = I² × R"],
      correct: 1,
    },
    {
      q: "Si duplicas la resistencia con el mismo voltaje, la corriente…",
      options: [
        "Se duplica",
        "Se mantiene igual",
        "Se reduce a la mitad",
        "Se vuelve negativa",
      ],
      correct: 2,
    },
  ],

  "led-parpadeante": [
    {
      q: "¿Qué función de Arduino controla el tiempo entre encendido y apagado?",
      options: ["millis()", "delay()", "analogRead()", "Serial.print()"],
      correct: 1,
    },
    {
      q: "¿Qué hace digitalWrite(LED_BUILTIN, HIGH)?",
      options: [
        "Lee el voltaje del pin",
        "Establece el pin en 5V (encendido)",
        "Reinicia el Arduino",
        "Configura el pin como entrada",
      ],
      correct: 1,
    },
    {
      q: "¿En qué función de Arduino se repite continuamente el código?",
      options: ["setup()", "loop()", "main()", "init()"],
      correct: 1,
    },
  ],

  "sensor-ldr-arduino": [
    {
      q: "¿Qué propiedad física cambia el LDR según la luz recibida?",
      options: ["Voltaje", "Corriente", "Resistencia", "Capacitancia"],
      correct: 2,
    },
    {
      q: "¿Qué función de Arduino lee el valor del LDR?",
      options: ["digitalRead()", "analogRead()", "tone()", "Serial.begin()"],
      correct: 1,
    },
    {
      q: "Con más luz, el LDR tiene…",
      options: [
        "Mayor resistencia → menos voltaje en A0",
        "Menor resistencia → mayor voltaje en A0",
        "La misma resistencia → voltaje constante",
        "Resistencia infinita",
      ],
      correct: 1,
    },
  ],

  "led-rgb-arduino": [
    {
      q: "¿Qué técnica usa Arduino para controlar el brillo de cada canal RGB?",
      options: ["analogWrite con PWM", "digitalRead", "SPI", "I2C"],
      correct: 0,
    },
    {
      q: "Para obtener color AMARILLO en un LED RGB, ¿qué canales enciendes?",
      options: [
        "Solo Rojo",
        "Rojo y Verde",
        "Verde y Azul",
        "Los tres al máximo",
      ],
      correct: 1,
    },
    {
      q: "¿Cuántas resistencias necesitas para un LED RGB de ánodo común?",
      options: ["1", "2", "3", "4"],
      correct: 2,
    },
  ],

  "matriz-led-8x8": [
    {
      q: "¿Cuántos LEDs controla una matriz 8x8?",
      options: ["16", "32", "64", "128"],
      correct: 2,
    },
    {
      q: "¿Qué técnica permite controlar 64 LEDs con pocos pines?",
      options: ["PWM", "Multiplexación", "I2C", "SPI directo"],
      correct: 1,
    },
    {
      q: "¿Cuál es la ventaja principal del driver MAX7219?",
      options: [
        "Alimenta el Arduino",
        "Reduce a 3 pines el control de toda la matriz",
        "Programa el Arduino vía USB",
        "Amplifica señales de audio",
      ],
      correct: 1,
    },
  ],

  "led-transistor": [
    {
      q: "¿Qué terminal del transistor NPN recibe la señal de control de Arduino?",
      options: ["Colector", "Emisor", "Base", "Gate"],
      correct: 2,
    },
    {
      q: "¿Cuál es la principal ventaja de usar un transistor para controlar el LED?",
      options: [
        "El LED no necesita resistencia",
        "Permite controlar cargas de mayor corriente desde un pin de Arduino",
        "El LED emite más luz",
        "Simplifica el código",
      ],
      correct: 1,
    },
    {
      q: "En configuración de saturación, el transistor actúa como…",
      options: [
        "Un amplificador lineal",
        "Una resistencia variable",
        "Un interruptor cerrado (ON)",
        "Un condensador",
      ],
      correct: 2,
    },
  ],
};
