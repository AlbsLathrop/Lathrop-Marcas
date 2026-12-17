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
      <div className="grid grid-cols-2 gap-3 md:gap-5">
        {videos.map((v) => (
          <button
            key={v.videoId}
            onClick={() => setVideoId(v.videoId)}
            className="card card-lift group overflow-hidden text-left"
            aria-label={`Ver testimonio en video de ${v.name}`}
          >
            <div className="relative aspect-[9/14] overflow-hidden bg-ink">
              {/* Miniatura vertical (oar2) del Short */}
              <Image
                src={`https://i.ytimg.com/vi/${v.videoId}/oar2.jpg`}
                alt=""
                fill
                sizes="(min-width: 768px) 300px, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" aria-hidden="true" />
              <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg ring-4 ring-white/30 transition duration-300 group-hover:scale-110 group-hover:bg-brand motion-reduce:transition-none">
                  <span className="ml-1 h-0 w-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-ink transition-colors group-hover:border-l-white" />
                </span>
              </span>
              <span className="absolute bottom-3 left-3 right-3 text-white">
                <span className="block font-display text-lg font-bold">{v.name}</span>
                <span className="block text-xs text-white/80">{v.tag}</span>
              </span>
            </div>
            <p className="p-4 text-sm text-graphite">{v.description}</p>
          </button>
        ))}
      </div>
      <VideoModal videoId={videoId} isOpen={videoId !== null} onClose={() => setVideoId(null)} />
    </>
  );
}
