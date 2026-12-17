'use client';

import { useState } from 'react';
import Image from 'next/image';
import VideoModal from './VideoModal';

const videos = [
  { name: 'Cherry Boom', description: 'Aseguró su marca y hoy opera con título vigente.', tag: 'Agencia · Publicidad', videoId: 'PicBZqTpIu4' },
  { name: 'StartHunt', description: 'Registró su marca antes de escalar su operación.', tag: 'B2B · Consultoría', videoId: 'GFLXJF8Pk7c' },
];

export default function VideoCards() {
  const [videoId, setVideoId] = useState<string | null>(null);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {videos.map((v) => (
          <button
            key={v.videoId}
            onClick={() => setVideoId(v.videoId)}
            className="card-lift group overflow-hidden rounded-xl border border-bone-line bg-white text-left"
            aria-label={`Ver testimonio en video de ${v.name}`}
          >
            <div className="relative aspect-video bg-ink">
              <Image
                src={`https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`}
                alt=""
                fill
                sizes="(min-width: 768px) 360px, 100vw"
                className="object-cover grayscale transition duration-300 group-hover:grayscale-0"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-lg transition group-hover:scale-105">
                  <span className="ml-1 h-0 w-0 border-y-[8px] border-l-[13px] border-y-transparent border-l-ink" />
                </span>
              </span>
            </div>
            <div className="p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-deep">{v.tag}</p>
              <p className="mt-1 font-display text-lg font-bold text-ink">{v.name}</p>
              <p className="mt-1 text-sm text-graphite">{v.description}</p>
            </div>
          </button>
        ))}
      </div>
      <VideoModal videoId={videoId} isOpen={videoId !== null} onClose={() => setVideoId(null)} />
    </>
  );
}
