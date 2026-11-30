// Events.jsx — Sección "Eventos"
// MÓVIL: grid 2x2, descripción SIEMPRE visible (no solo en hover, que no funciona en táctil).
// DESKTOP: grid 4 columnas, descripción aparece en hover.
// Los eventos y sus fotos vienen de Supabase (tablas events + event_photos, bucket event-photos).

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { supabase } from "../library/supabaseClient";

const PLACEHOLDER_COLORS = [
  "bg-olive",
  "bg-terracotta",
  "bg-olive/80",
  "bg-terracotta/70",
];

function Events() {
  // Aquí guardo los eventos. Empieza como array vacío para que el .map no pete antes de que lleguen.
  const [events, setEvents] = useState([]);

  // Pido los eventos a Supabase una sola vez al cargar (por eso el [] del final).
  useEffect(() => {
    supabase
      .from("events")
      // Me traigo el evento y, dentro, sus fotos (van relacionadas por la clave foránea).
      .select(
        "id, title, description,event_date,location, event_photos(id,storage_path,sort_order)",
      )
      .eq("is_published", true)
      .order("event_date", { ascending: false, nullsFirst: false })
      .order("sort_order", { referencedTable: "event_photos", ascending: true })
      .then(({ data, error }) => {
        // Si Supabase falla (sin conexión, proyecto pausado...), la sección
        // se queda vacía en vez de romper toda la web.
        if (error) {
          console.error("Error al cargar los eventos:", error.message);
          return;
        }
        // Guardo los eventos. Si data viniera null, pongo [] para que el .map no rompa.
        setEvents(data ?? []);
      });
  }, []);

  return (
    <section id="events" className="bg-cream py-14 md:py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-body text-terracotta text-xs sm:text-sm uppercase tracking-widest mb-3 sm:mb-4"
        >
          Eventos
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display text-olive text-2xl sm:text-3xl md:text-4xl mb-3 sm:mb-4"
        >
          Cada evento, una historia única
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-body text-olive/60 text-sm sm:text-base mb-10 sm:mb-14 max-w-xl"
        >
          Próximamente compartiremos aquí las historias que hemos tenido el
          honor de traducir.
        </motion.p>

        {/* Grid: 2 columnas en móvil, 4 en desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {events.map((event, index) => {
            // La primera foto del evento es la portada. Si no tiene fotos, queda undefined.
            const firstPhoto = event.event_photos[0];

            const eventDate = event.event_date
              ? new Date(event.event_date).toLocaleDateString("es-ES", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })
              : null;

            // En la tabla solo guardo la ruta (ej: 1/foto-1.JPG). getPublicUrl la convierte en URL completa.
            // Si no hay foto, null. OJO: mayúsculas y extensión tienen que coincidir con Storage.
            const eventPhotoUrl = firstPhoto
              ? supabase.storage
                  .from("event-photos")
                  .getPublicUrl(firstPhoto.storage_path).data.publicUrl
              : null;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="group relative overflow-hidden rounded-xl sm:rounded-2xl aspect-3/4"
              >
                {/* Si hay portada pinto la foto, si no el placeholder de color */}
                {firstPhoto ? (
                  <img
                    src={eventPhotoUrl}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  ></img>
                ) : (
                  <div
                    className={`w-full h-full ${PLACEHOLDER_COLORS[index % 4]} flex items-center justify-center`}
                  >
                    {/* Logo de marca de agua. alt vacío porque es decorativo */}
                    <img
                      src="/logo-bermeja.jpg"
                      alt=""
                      className="w-1/2 max-w-32 rounded-lg "
                    />
                  </div>
                )}

                {/* Overlay con info:
                  - En MÓVIL (< sm): descripción siempre visible
                  - En DESKTOP (≥ sm): descripción solo en hover           */}
                <div className="absolute inset-0 bg-linear-to-t from-olive/95 via-olive/50 to-transparent flex flex-col justify-end p-3 sm:p-4 lg:p-5 cursor-pointer">
                  <span className="font-body text-terracotta text-[10px] sm:text-xs uppercase tracking-wider mb-1">
                    {event.title}
                  </span>
                  {/* Descripción: siempre visible en móvil, aparece en hover en desktop */}
                  <p className="font-body text-offwhite text-xs leading-relaxed mb-1.5 sm:opacity-0 sm:group-hover:opacity-100 sm:transition-opacity sm:duration-300">
                    {event.description}
                  </p>
                  {event.location && (
                    <span className="font-body text-offwhite/50 text-[10px] sm:text-xs">
                      {event.location}
                    </span>
                  )}
                  {eventDate && (
                    <span className="font-body text-offwhite/50 text-[10px] sm:text-xs">
                      {eventDate}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Events;
