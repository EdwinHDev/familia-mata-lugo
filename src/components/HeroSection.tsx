"use client";

import { Button } from "@heroui/react";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative h-dvh flex items-center justify-center overflow-hidden">
      {/* Background con overlay oscuro */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/images/accidente/accidente-1.jpeg"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Contenido principal */}
      <div className="relative z-20 container mx-auto px-4 py-12 sm:py-20">
        <div className="max-w-5xl mx-auto">
          {/* Badge superior */}
          <div className="flex justify-center mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2 bg-red-500/90 backdrop-blur-sm px-4 py-2 sm:px-6 sm:py-3 rounded-full">
              <span className="relative flex h-2 w-2 sm:h-3 sm:w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 sm:h-3 sm:w-3 bg-white"></span>
              </span>
              <span className="text-white font-semibold text-xs sm:text-sm uppercase tracking-wide">
                Emergencia Médica Activa
              </span>
            </div>
          </div>

          {/* Título principal */}
          <h1 className="text-center mb-6 sm:mb-8">
            <span className="block text-white text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-tight sm:leading-none mb-3 sm:mb-4">
              Familia Mata Lugo
            </span>
            <span className="block text-yellow-400 text-2xl sm:text-4xl lg:text-5xl font-bold">
              Necesita Tu Ayuda
            </span>
          </h1>

          {/* Descripción */}
          <p className="text-white text-base sm:text-xl lg:text-2xl xl:text-3xl text-center max-w-4xl mx-auto mb-8 sm:mb-12 leading-relaxed font-light px-2">
            Un accidente devastador cambió sus vidas el 4 de abril de 2026.
            <span className="block mt-2 sm:mt-3 font-semibold text-yellow-300">
              Hoy necesitan de tu solidaridad para recuperarse.
            </span>
          </p>

          {/* Botones de acción */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-16 px-4">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-black font-bold text-base sm:text-lg px-8 sm:px-10 py-6 sm:py-7 shadow-2xl transform hover:scale-105 transition-all"
              onPress={() => {
                document.getElementById('donaciones')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span className="text-xl sm:text-2xl mr-2">❤️</span>
              <span className="text-base sm:text-lg">Hacer una Donación</span>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-black font-bold text-base sm:text-lg px-8 sm:px-10 py-6 sm:py-7 transition-all"
              onPress={() => {
                document.getElementById('historia')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span className="text-base sm:text-lg">Conoce Más</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-50 animate-bounce">
        <div className="text-white text-center">
          <div className="text-xs sm:text-sm mb-1 sm:mb-2 font-medium">Conoce más</div>
          <svg className="w-5 h-5 sm:w-6 sm:h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
