"use client";

import { useState } from "react";
import { Button, Card } from "@heroui/react";

interface DonationMethod {
  id: string;
  name: string;
  emoji: string;
  color: string;
  details: { label: string; value: string; copyable: boolean }[];
  note?: string;
}

const methods: DonationMethod[] = [
  {
    id: "transferencia",
    name: "Transferencia Bancaria",
    emoji: "🏦",
    color: "from-blue-500 to-blue-700",
    details: [
      { label: "Banco", value: "Banesco Banco Universal", copyable: false },
      { label: "Tipo", value: "Cuenta Corriente (VES)", copyable: false },
      { label: "Cuenta", value: "0134-0456-92-4561055631", copyable: true },
      { label: "Titular", value: "JOSLYN DANIELA LUGO MORENO", copyable: true },
      { label: "Cédula", value: "V-27390176", copyable: true },
    ],
    note: "Envía tu comprobante por WhatsApp"
  },
  {
    id: "pagomovil",
    name: "Pago Móvil",
    emoji: "📱",
    color: "from-green-500 to-green-700",
    details: [
      { label: "Banco", value: "Banesco", copyable: false },
      { label: "Teléfono", value: "04147693671", copyable: true },
      { label: "Cédula", value: "V-27390176", copyable: true },
      { label: "Titular", value: "JOSLYN DANIELA LUGO MORENO", copyable: true },
    ],
    note: "Confirma tu pago por WhatsApp"
  },
  {
    id: "zelle",
    name: "Zelle",
    emoji: "💵",
    color: "from-purple-500 to-purple-700",
    details: [
      { label: "Email", value: "Matayose09@gmail.com", copyable: true },
    ],
    note: "Incluye tu nombre en la nota"
  },
  {
    id: "binance",
    name: "Binance",
    emoji: "₿",
    color: "from-yellow-500 to-orange-600",
    details: [
      { label: "Binance ID", value: "544764577", copyable: true },
    ],
    note: "Usa Binance Pay o P2P"
  },
];

export function DonationSection() {
  const [copied, setCopied] = useState<string>("");

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(""), 2000);
  };

  return (
    <section id="donaciones" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 mb-6">
              Cómo Donar
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Elige el método que prefieras. Cada aporte, sin importar el monto, marca la diferencia.
            </p>

            {/* Transparency badge */}
            <div className="inline-flex items-center gap-3 bg-green-50 border-2 border-green-500 rounded-xl px-6 py-4">
              <span className="text-3xl">✅</span>
              <div className="text-left">
                <p className="font-bold text-green-900">100% Transparente</p>
                <p className="text-sm text-green-700">
                  Todos los fondos van directamente a gastos médicos. Publicaremos actualizaciones.
                </p>
              </div>
            </div>
          </div>

          {/* Donation Methods */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 max-w-5xl mx-auto">
            {methods.map((method) => (
              <div key={method.id} className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden hover:border-gray-300 transition-all shadow-lg hover:shadow-xl">
                {/* Header con gradiente */}
                <div className={`bg-linear-to-r ${method.color} p-5 text-white`}>
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{method.emoji}</div>
                    <h3 className="text-xl font-bold">{method.name}</h3>
                  </div>
                </div>

                {/* Detalles */}
                <div className="p-5 space-y-3">
                  {method.details.map((detail, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-500 uppercase mb-1">
                            {detail.label}
                          </p>
                          <p className="text-sm font-bold text-gray-900 break-all">
                            {detail.value}
                          </p>
                        </div>
                        {detail.copyable && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="shrink-0"
                            onPress={() => handleCopy(detail.value, `${method.id}-${idx}`)}
                          >
                            {copied === `${method.id}-${idx}` ? (
                              <span className="text-green-600 text-lg">✓</span>
                            ) : (
                              <span className="text-gray-400 text-lg">📋</span>
                            )}
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}

                  {method.note && (
                    <div className="pt-3 border-t border-gray-200">
                      <p className="text-xs text-gray-600">
                        💡 {method.note}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* WhatsApp CTA */}
          <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                ¿Tienes dudas o prefieres donar en efectivo?
              </h3>
              <p className="text-base text-gray-600 mb-6">
                Contáctanos por WhatsApp para coordinar o resolver cualquier pregunta sobre las donaciones.
              </p>
              <Button
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-6"
                onPress={() => {
                  window.open("https://wa.me/584147693671?text=Hola,%20quiero%20ayudar%20a%20la%20familia%20Mata%20Lugo", "_blank");
                }}
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Contactar por WhatsApp
              </Button>
            </div>
          </div>

          {/* Otras formas de ayudar */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              ¿No puedes donar ahora?
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              También puedes ayudar compartiendo esta página en tus redes sociales. 
              Cada persona que conozca esta historia es una oportunidad más de recibir apoyo.
            </p>
            <Button
              size="lg"
              variant="outline"
              className="font-semibold border-2"
              onPress={() => {
                if (navigator.share) {
                  navigator.share({
                    title: "Ayuda a la Familia Mata",
                    text: "Una familia necesita nuestra ayuda tras un grave accidente. Cada donación cuenta.",
                    url: window.location.href
                  });
                }
              }}
            >
              <span className="text-xl mr-2">📤</span>
              Compartir Esta Campaña
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
