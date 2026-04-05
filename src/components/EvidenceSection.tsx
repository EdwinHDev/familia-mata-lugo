"use client";

import { useState } from "react";
import { Card, Button, Modal } from "@heroui/react";
import Image from "next/image";

interface MediaFile {
  type: "image" | "video";
  src: string;
}

interface EvidenceGroup {
  id: string;
  title: string;
  patient: string;
  description: string;
  icon: string;
  files: MediaFile[];
  sensitive: boolean;
}

const evidenceGroups: EvidenceGroup[] = [
  {
    id: "radiografias-joskarlyn",
    title: "Radiografías de Piernas",
    patient: "Joskarlyn Lugo (Madre)",
    description: "Fracturas múltiples en ambas piernas",
    icon: "🦴",
    files: [
      { type: "image", src: "/images/placa-piernas/placa-1.jpeg" },
      { type: "image", src: "/images/placa-piernas/placa-2.jpeg" },
      { type: "image", src: "/images/placa-piernas/placa-3.jpeg" },
      { type: "image", src: "/images/placa-piernas/placa-4.jpeg" },
    ],
    sensitive: false,
  },
  {
    id: "estudio-craneo",
    title: "Estudio de Cráneo",
    patient: "Karleannys Mata (Menor)",
    description: "Fractura de cráneo múltiple",
    icon: "🧠",
    files: [
      { type: "video", src: "/videos/estudio-craneo.mp4" },
    ],
    sensitive: true,
  },
  {
    id: "lesiones-fisicas",
    title: "Lesiones Físicas",
    patient: "Familia Mata Lugo",
    description: "Fotografías de lesiones del accidente",
    icon: "🩹",
    files: [
      { type: "image", src: "/images/lesiones/lesion-craneo.jpeg" },
      { type: "image", src: "/images/lesiones/lesion-craneo-2.jpeg" },
      { type: "image", src: "/images/lesiones/lesion-rodilla.jpeg" },
    ],
    sensitive: true,
  },
  {
    id: "insumos-medicos",
    title: "Insumos Médicos",
    patient: "Requerimientos Hospitalarios",
    description: "Lista de insumos necesarios",
    icon: "💊",
    files: [
      { type: "image", src: "/images/lista-de-insumos.png" },
    ],
    sensitive: false,
  },
  {
    id: "evidencia-accidente",
    title: "Evidencia del Accidente",
    patient: "Escena del Incidente",
    description: "Documentación del accidente",
    icon: "🚗",
    files: [
      { type: "image", src: "/images/accidente/accidente-1.jpeg" },
      { type: "video", src: "/images/accidente/accidente-1.mp4" },
      { type: "video", src: "/images/accidente/accidente-2.mp4" },
    ],
    sensitive: true,
  },
];

export function EvidenceSection() {
  const [revealedGroups, setRevealedGroups] = useState<Set<string>>(new Set());
  const [modalOpen, setModalOpen] = useState(false);
  const [currentGroup, setCurrentGroup] = useState<EvidenceGroup | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const revealGroup = (id: string) => {
    const newRevealed = new Set(revealedGroups);
    newRevealed.add(id);
    setRevealedGroups(newRevealed);
  };

  const openGallery = (group: EvidenceGroup, startIndex: number = 0) => {
    console.log('Opening gallery:', group.title, 'modalOpen will be:', true);
    setCurrentGroup(group);
    setCurrentIndex(startIndex);
    setModalOpen(true);
  };

  const nextImage = () => {
    if (currentGroup) {
      setCurrentIndex((prev) => (prev + 1) % currentGroup.files.length);
    }
  };

  const prevImage = () => {
    if (currentGroup) {
      setCurrentIndex((prev) => 
        prev === 0 ? currentGroup.files.length - 1 : prev - 1
      );
    }
  };

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6">
              Evidencia Médica
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Documentación real de las lesiones y el accidente. Transparencia total.
            </p>
            
            {/* Warning */}
            <div className="inline-flex items-start gap-3 bg-yellow-500/20 border-2 border-yellow-500 rounded-xl px-6 py-4 max-w-2xl">
              <span className="text-3xl">⚠️</span>
              <div className="text-left">
                <p className="font-bold text-yellow-300 mb-1">Advertencia de Contenido Sensible</p>
                <p className="text-sm text-yellow-100">
                  Algunas tarjetas contienen contenido médico explícito.
                </p>
              </div>
            </div>
          </div>

          {/* Evidence Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {evidenceGroups.map((group) => {
              const isRevealed = revealedGroups.has(group.id);
              const shouldBlur = group.sensitive && !isRevealed;

              return (
                <Card key={group.id} variant="secondary" className="overflow-hidden">
                  <Card.Header className="p-4 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{group.icon}</span>
                      <div className="flex-1">
                        <Card.Title className="text-lg font-bold">{group.title}</Card.Title>
                        <Card.Description className="text-xs">{group.patient}</Card.Description>
                      </div>
                    </div>
                  </Card.Header>

                  <Card.Content className="p-4 pt-0">
                    <p className="text-sm text-gray-400 mb-4">{group.description}</p>

                    {shouldBlur ? (
                      <div className="bg-linear-to-br from-yellow-900 to-red-900 rounded-lg p-6 text-center">
                        <div className="text-4xl mb-3">🔒</div>
                        <p className="text-white font-bold text-sm mb-2">Contenido Sensible</p>
                        <Button
                          size="sm"
                          onPress={() => revealGroup(group.id)}
                        >
                          Revelar
                        </Button>
                      </div>
                    ) : (
                      <div>
                        <div className="grid grid-cols-3 gap-2 mb-3">
                          {group.files.slice(0, 3).map((file, idx) => (
                            <div
                              key={idx}
                              className="relative aspect-square rounded-lg overflow-hidden bg-gray-800 cursor-pointer hover:ring-2 hover:ring-white transition-all"
                              onClick={() => openGallery(group, idx)}
                            >
                              {file.type === "image" ? (
                                <Image
                                  src={file.src}
                                  alt={`${group.title} ${idx + 1}`}
                                  fill
                                  className="object-cover"
                                />
                              ) : (
                                <div className="absolute inset-0 flex items-center justify-center bg-gray-700">
                                  <span className="text-2xl">▶️</span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                        <Button
                          size="sm"
                          fullWidth
                          variant="outline"
                          onPress={() => openGallery(group)}
                        >
                          Ver {group.files.length} {group.files.length === 1 ? 'archivo' : 'archivos'}
                        </Button>
                      </div>
                    )}
                  </Card.Content>
                </Card>
              );
            })}
          </div>

          {/* Modal con Hero UI */}
          {modalOpen && (
          <Modal>
            <Modal.Backdrop isOpen={modalOpen} onOpenChange={setModalOpen}>
              <Modal.Container size="full">
                <Modal.Dialog>
                <Modal.Header>
                  <div className="flex-1">
                    <Modal.Heading>
                      {currentGroup?.title}
                    </Modal.Heading>
                    <p>
                      {currentIndex + 1} / {currentGroup?.files.length}
                    </p>
                  </div>
                  <Modal.CloseTrigger />
                </Modal.Header>

                <Modal.Body>
                  {currentGroup && (
                    <>
                      {currentGroup.files[currentIndex].type === "image" ? (
                        <div className="relative w-full h-[80vh]">
                          <Image
                            src={currentGroup.files[currentIndex].src}
                            alt={`${currentGroup.title} ${currentIndex + 1}`}
                            fill
                            className="object-contain"
                          />
                        </div>
                      ) : (
                        <video
                          src={currentGroup.files[currentIndex].src}
                          controls
                          className="w-full h-full"
                          autoPlay
                        >
                          Tu navegador no soporta video.
                        </video>
                      )}

                      {currentGroup.files.length > 1 && (
                        <>
                          <Button
                            className="absolute left-4 top-1/2 -translate-y-1/2"
                            onPress={prevImage}
                          >
                            ‹
                          </Button>
                          <Button
                            className="absolute right-4 top-1/2 -translate-y-1/2"
                            onPress={nextImage}
                          >
                            ›
                          </Button>
                        </>
                      )}
                    </>
                  )}
                </Modal.Body>

                {currentGroup && currentGroup.files.length > 1 && (
                  <Modal.Footer>
                    <div className="flex gap-2 justify-center overflow-x-auto">
                      {currentGroup.files.map((file, idx) => (
                        <div
                          key={idx}
                          className={`relative w-16 h-16 rounded-lg overflow-hidden cursor-pointer transition-all ${
                            idx === currentIndex
                              ? 'ring-2 ring-white scale-110'
                              : 'opacity-50 hover:opacity-100'
                          }`}
                          onClick={() => setCurrentIndex(idx)}
                        >
                          {file.type === "image" ? (
                            <Image
                              src={file.src}
                              alt={`Thumbnail ${idx + 1}`}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center bg-gray-700">
                              <span className="text-xl">▶️</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </Modal.Footer>
                )}
              </Modal.Dialog>
            </Modal.Container>
            </Modal.Backdrop>
          </Modal>
          )}
        </div>
      </div>
    </section>
  );
}
