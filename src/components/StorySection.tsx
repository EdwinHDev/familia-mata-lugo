"use client";

import { Card } from "@heroui/react";

export function StorySection() {
  return (
    <section id="historia" className="py-20 bg-linear-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="inline-block bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              📅 4 de Abril, 2026 - 9:00 AM
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 mb-6">
              Nuestra Historia
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hoy acudimos a ustedes con el corazón en la mano para pedir su ayuda en un momento muy difícil para nuestra familia.
            </p>
          </div>

          {/* Timeline Story */}
          <div className="relative">
            {/* Línea vertical del timeline */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-linear-to-b from-red-500 via-orange-500 to-yellow-500"></div>

            {/* Evento 1: El Accidente */}
            <div className="mb-16 md:mb-20">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="md:w-1/2 md:text-right">
                  <Card variant="tertiary" className="p-8 shadow-xl">
                    <div className="text-6xl mb-4">🚗💥</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">El Accidente</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Dos de nuestros seres queridos, una madre y su hija de 13 años, sufrieron un grave accidente 
                      automovilístico que ha cambiado sus vidas por completo. Ambas resultaron con lesiones severas 
                      y necesitan múltiples cirugías urgentes para poder recuperarse.
                    </p>
                  </Card>
                </div>
                <div className="hidden md:block w-12 h-12 bg-red-500 rounded-full border-4 border-white shadow-lg shrink-0 z-10"></div>
                <div className="md:w-1/2"></div>
              </div>
            </div>

            {/* Evento 2: Las Lesiones */}
            <div className="mb-16 md:mb-20">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="md:w-1/2"></div>
                <div className="hidden md:block w-12 h-12 bg-orange-500 rounded-full border-4 border-white shadow-lg shrink-0 z-10"></div>
                <div className="md:w-1/2">
                  <Card variant="tertiary" className="p-8 shadow-xl">
                    <div className="text-6xl mb-4">🏥</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Las Cirugías Necesarias</h3>
                    <div className="space-y-4 text-gray-700">
                      <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                        <p className="font-bold text-red-900 mb-2">La niña (13 años)</p>
                        <p className="text-sm">Necesita someterse a dos operaciones delicadas: una en el cráneo y otra en la nariz. 
                        Su estado requiere atención médica especializada para poder sanar correctamente y evitar complicaciones futuras.</p>
                      </div>
                      <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                        <p className="font-bold text-red-900 mb-2">Su mamá</p>
                        <p className="text-sm">Ambas piernas resultaron gravemente afectadas y necesita dos cirugías en cada una 
                        para poder volver a caminar y recuperar su movilidad.</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </div>

            {/* Evento 3: La Realidad */}
            <div className="mb-16 md:mb-20">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="md:w-1/2 md:text-right">
                  <Card variant="tertiary" className="p-8 shadow-xl">
                    <div className="text-6xl mb-4">💰</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">El Proceso Médico</h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Este proceso médico es largo, doloroso y muy costoso. Como familia, estamos haciendo todo lo posible, 
                      pero los gastos superan nuestras posibilidades.
                    </p>
                    <p className="text-red-700 font-semibold">
                      Por eso hoy recurrimos a su generosidad. Cualquier aporte, por pequeño que sea, nos acerca un paso más 
                      a que ellas puedan recibir las operaciones que necesitan.
                    </p>
                  </Card>
                </div>
                <div className="hidden md:block w-12 h-12 bg-yellow-500 rounded-full border-4 border-white shadow-lg shrink-0 z-10"></div>
                <div className="md:w-1/2"></div>
              </div>
            </div>

            {/* Evento 4: La Esperanza */}
            <div>
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="md:w-1/2"></div>
                <div className="hidden md:block w-12 h-12 bg-green-500 rounded-full border-4 border-white shadow-lg shrink-0 z-10 animate-pulse"></div>
                <div className="md:w-1/2">
                  <Card variant="secondary" className="p-8 shadow-xl bg-linear-to-br from-green-50 to-emerald-50 border-2 border-green-200">
                    <div className="text-6xl mb-4">🙏✨</div>
                    <h3 className="text-2xl font-bold text-green-900 mb-4">Tu Ayuda Marca la Diferencia</h3>
                    <p className="text-green-800 leading-relaxed mb-4">
                      Si no puedes donar, también nos ayudaría muchísimo que compartas esta campaña para que llegue a más personas.
                    </p>
                    <p className="text-lg font-bold text-green-900">
                      Gracias de corazón por tomarte el tiempo de leer, por tu apoyo y por ser parte de esta esperanza.
                    </p>
                  </Card>
                </div>
              </div>
            </div>
          </div>

          {/* Quote final */}
          <div className="mt-20 text-center">
            <blockquote className="text-2xl sm:text-3xl font-bold text-gray-800 italic max-w-4xl mx-auto">
              "Cualquier aporte, por pequeño que sea,
              <span className="block mt-4 text-green-600">
                nos acerca un paso más a que ellas puedan tener una oportunidad de recuperarse."
              </span>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
