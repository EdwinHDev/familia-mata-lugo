"use client";

import { Card } from "@heroui/react";

export function AppealSection() {
  return (
    <section id="historia" className="py-16 sm:py-20 bg-linear-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
              Un Mensaje de Corazón
            </h2>
            <div className="w-24 h-1 bg-red-500 mx-auto rounded-full"></div>
          </div>

          {/* Mensaje principal */}
          <div className="space-y-6 text-gray-700 text-base sm:text-lg leading-relaxed">
            <p className="text-center font-medium text-lg sm:text-xl text-gray-800">
              Hoy acudimos a ustedes con el corazón en la mano para pedir su ayuda en un momento muy difícil para nuestra familia.
            </p>

            <Card variant="tertiary" className="p-6 sm:p-8">
              <p className="mb-4">
                Dos de nuestros seres queridos, una madre y su hija de 13 años, sufrieron un grave accidente automovilístico que ha cambiado sus vidas por completo. Ambas resultaron con lesiones severas y necesitan múltiples cirugías urgentes para poder recuperarse.
              </p>
            </Card>

            {/* Casos médicos */}
            <div className="grid md:grid-cols-2 gap-4 sm:gap-6 my-8">
              <Card variant="secondary" className="p-6 border-l-4 border-red-500">
                <div className="text-4xl mb-3">👧</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">La niña (13 años)</h3>
                <p className="text-sm sm:text-base">
                  Necesita someterse a dos operaciones delicadas: una en el cráneo y otra en la nariz. Su estado requiere atención médica especializada para poder sanar correctamente y evitar complicaciones futuras.
                </p>
              </Card>

              <Card variant="secondary" className="p-6 border-l-4 border-red-500">
                <div className="text-4xl mb-3">👩</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Su mamá</h3>
                <p className="text-sm sm:text-base">
                  Debido al accidente, ambas piernas resultaron gravemente afectadas y necesita dos cirugías en cada una para poder volver a caminar y recuperar su movilidad.
                </p>
              </Card>
            </div>

            <Card variant="tertiary" className="p-6 sm:p-8 bg-yellow-50 border-2 border-yellow-200">
              <p className="mb-4">
                Este proceso médico es largo, doloroso y muy costoso. Como familia, estamos haciendo todo lo posible, pero los gastos superan nuestras posibilidades.
              </p>
              <p className="font-semibold text-red-700">
                Por eso hoy recurrimos a su generosidad. Cualquier aporte, por pequeño que sea, nos acerca un paso más a que ellas puedan recibir las operaciones que necesitan y tener una oportunidad de recuperarse.
              </p>
            </Card>

            {/* Llamado a la acción */}
            <div className="bg-linear-to-br from-green-50 to-emerald-50 rounded-2xl p-6 sm:p-8 border-2 border-green-200 text-center mt-8">
              <div className="text-5xl mb-4">🙏</div>
              <p className="text-lg sm:text-xl font-semibold text-green-900 mb-3">
                Si no puedes donar, también nos ayudaría muchísimo que compartas esta campaña para que llegue a más personas.
              </p>
              <p className="text-base sm:text-lg text-green-800">
                Gracias de corazón por tomarte el tiempo de leer, por tu apoyo y por ser parte de esta esperanza.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
