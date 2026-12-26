import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus,
  RotateCw,
  MapPin,
  Calendar,
  Heart,
  Pencil,
  X,
  Upload,
  Trash2,
  Image as ImageIcon,
} from 'lucide-react'
import { POLAROIDS } from '../data/content'

const FAV_STORAGE_KEY = 'aaa_gallery_favorites'
const ENTRIES_STORAGE_KEY = 'aaa_gallery_entries'
const MAX_UPLOAD_BYTES = 1.5 * 1024 * 1024 // 1.5 MB limit for localStorage safety

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function PolaroidItem({ item, isFav, onToggleFav, onEdit }) {
  const [flipped, setFlipped] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)
  const hasImage = Boolean(item.image) && !imgFailed
  const isBlank = !item.image && !item.title && !item.backNote

  useEffect(() => {
    setImgFailed(false)
  }, [item.image])

  const handleCardClick = () => {
    if (isBlank) {
      onEdit(item)
    } else {
      setFlipped((f) => !f)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ rotate: 0, y: -6, scale: 1.015 }}
      style={{ rotate: item.tilt }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="perspective-1200 w-full"
    >
      <div className="relative aspect-[4/5] w-full">
        <motion.button
          type="button"
          onClick={handleCardClick}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 24 }}
          className="group relative block h-full w-full cursor-pointer text-left preserve-3d focus:outline-none"
          aria-label={
            isBlank
              ? `Agregar foto y nota en ${item.filmCode}`
              : flipped
                ? `Ver frente de ${item.title || item.filmCode}`
                : `Voltear ${item.title || item.filmCode} para leer la nota`
          }
        >
          {/* CARA FRONTAL — Polaroid */}
          <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-[6px] bg-[#ede8de] p-3 pb-4 text-[#191817] shadow-2xl shadow-black/60">
            {/* Cinta adhesiva sutil arriba */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-1 rounded-[1px] border border-white/25 bg-[#f5e7c4]/45 backdrop-blur-[2px]"
            />

            {/* Marco de foto o espacio vacío */}
            <div className="relative aspect-square w-full overflow-hidden rounded-[2px] bg-[#161311]">
              {hasImage ? (
                <img
                  src={item.image}
                  alt={item.title || item.filmCode}
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-[#ede8de]/20 bg-[#1e1a17] p-5 text-center text-[#d8d0c4] transition-colors group-hover:border-[#f09a59]/50 group-hover:bg-[#241e1a]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#ede8de]/20 bg-black/25 transition-transform group-hover:scale-105">
                    {imgFailed ? (
                      <ImageIcon className="h-5 w-5 text-[#f09a59]" />
                    ) : (
                      <Plus className="h-5 w-5 text-[#f09a59]" />
                    )}
                  </span>
                  <p className="mt-3 font-serif italic text-xl leading-tight text-[#f5eee3]">
                    {imgFailed ? 'No se pudo cargar la foto' : 'Espacio libre'}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#b9afa0]">
                    Toca para agregar
                  </p>
                </div>
              )}

              {/* Etiqueta de rollo */}
              <span className="absolute bottom-2 right-2 rounded bg-black/55 px-1.5 py-0.5 font-mono text-[9px] tracking-widest text-[#f09a59] backdrop-blur-sm">
                {item.filmCode}
              </span>
            </div>

            {/* Pie escrito de la Polaroid */}
            <div className="mt-3 flex items-end justify-between gap-2 px-1">
              <div className="min-w-0">
                <p className="truncate font-hand text-[1.45rem] font-semibold leading-none text-[#1f1e1c]">
                  {item.title || 'Sin título todavía'}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#6b655c]">
                  {item.date || 'Para llenar juntos'}
                </p>
              </div>
              <span className="flex shrink-0 items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-[#0f766e]">
                {isBlank ? (
                  <>
                    <Plus className="h-3 w-3" />
                    Llenar
                  </>
                ) : (
                  <>
                    <RotateCw className="h-3 w-3" />
                    Nota
                  </>
                )}
              </span>
            </div>
          </div>

          {/* CARA TRASERA — Reverso con nota */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-[6px] border border-[#d6cec0] bg-[#e9e2d5] p-5 text-[#1f1e1c] shadow-2xl shadow-black/60">
            <div className="flex items-center justify-between border-b border-[#1f1e1c]/12 pb-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0f766e]">
                {item.filmCode} · REVERSO
              </span>
              {isFav && (
                <span className="inline-flex items-center gap-1 rounded bg-[#f09a59]/20 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#9a4b14]">
                  <Heart className="h-2.5 w-2.5 fill-[#c26d1f] text-[#c26d1f]" />
                  Favorita
                </span>
              )}
            </div>

            <div className="my-auto py-3">
              <p className="font-hand text-[1.6rem] leading-[1.22] text-[#1c1a17]">
                {item.backNote ? `“${item.backNote}”` : 'Espacio reservado para escribir algo bonito juntos.'}
              </p>
            </div>

            <div className="space-y-1.5 border-t border-[#1f1e1c]/12 pt-3 text-[11px] text-[#5c564e]">
              {item.date && (
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3 w-3 text-[#c26d1f]" />
                  <span className="font-mono text-[10px] uppercase tracking-wider">{item.date}</span>
                </div>
              )}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 truncate">
                  <MapPin className="h-3 w-3 shrink-0 text-[#0f766e]" />
                  <span className="truncate font-hand text-base leading-none">
                    {item.location || 'Por escribir'}
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-[#0f766e]">
                  <RotateCw className="h-3 w-3" />
                  Foto
                </span>
              </div>
            </div>
          </div>
        </motion.button>

        {/* Controles flotantes fuera del botón de volteo (no activan el giro) */}
        <div className="pointer-events-none absolute left-5 right-5 top-5 z-20 flex items-center justify-between">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onToggleFav(item.id)
            }}
            aria-label={isFav ? 'Quitar de favoritos' : 'Marcar como favorito'}
            className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/55 text-[#f5eee3] backdrop-blur-sm transition-transform hover:scale-110 active:scale-95"
          >
            <Heart
              className={`h-3.5 w-3.5 transition-colors ${
                isFav ? 'fill-[#f09a59] text-[#f09a59]' : 'text-[#f5eee3]'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onEdit(item)
            }}
            aria-label={isBlank ? `Agregar contenido a ${item.filmCode}` : `Editar ${item.title || item.filmCode}`}
            className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/55 text-[#f5eee3] backdrop-blur-sm transition-transform hover:scale-110 active:scale-95"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function EditSlotModal({ item, onClose, onSave, onClear }) {
  const fileRef = useRef(null)
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [location, setLocation] = useState('')
  const [backNote, setBackNote] = useState('')
  const [image, setImage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!item) return
    setTitle(item.title || '')
    setDate(item.date || '')
    setLocation(item.location || '')
    setBackNote(item.backNote || '')
    setImage(item.image || '')
    setError('')
  }, [item])

  useEffect(() => {
    if (!item) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [item, onClose])

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Selecciona un archivo de imagen válido.')
      return
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setError('La imagen pesa más de 1.5 MB. Intenta con una más ligera para que se guarde bien.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result)
        setError('')
      }
    }
    reader.onerror = () => setError('No se pudo leer esa imagen.')
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(item.id, {
      image: image.trim(),
      title: title.trim(),
      date: date.trim(),
      location: location.trim(),
      backNote: backNote.trim(),
    })
  }

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.form
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-slot-title"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-realm-accent/25 bg-realm-surface shadow-2xl shadow-black/70"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-realm-accent">
                  {item.filmCode}
                </p>
                <h3 id="edit-slot-title" className="font-serif text-2xl text-realm-text">
                  Editar Polaroid
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-realm-muted transition-colors hover:border-white/35 hover:text-realm-text"
                aria-label="Cerrar editor"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto px-6 py-5">
              {/* Vista previa + carga */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-white/12 bg-black/40">
                  {image ? (
                    <img src={image} alt="Vista previa" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-realm-muted">
                      <ImageIcon className="h-6 w-6" />
                    </div>
                  )}
                </div>

                <div className="flex-1 space-y-2">
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-full border border-realm-accent/45 bg-realm-accent/15 px-3.5 py-1.5 text-xs font-medium text-realm-text transition-colors hover:bg-realm-accent/25"
                    >
                      <Upload className="h-3.5 w-3.5 text-realm-accent" />
                      Subir foto
                    </button>
                    {image && (
                      <button
                        type="button"
                        onClick={() => setImage('')}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-realm-muted transition-colors hover:border-white/30 hover:text-realm-text"
                      >
                        Quitar foto
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={image.startsWith('data:') ? '' : image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="O pega un enlace de imagen (https://...)"
                    className="w-full rounded-xl border border-white/12 bg-black/30 px-3 py-2 text-xs text-realm-text placeholder:text-realm-muted/60 focus:border-realm-accent/60 focus:outline-none"
                  />
                </div>
              </div>

              {error && <p className="text-xs text-[#f28b82]">{error}</p>}

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-realm-muted">
                    Título
                  </span>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ej. Tarde juntos"
                    className="w-full rounded-xl border border-white/12 bg-black/30 px-3.5 py-2 text-sm text-realm-text placeholder:text-realm-muted/50 focus:border-realm-accent/60 focus:outline-none"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-realm-muted">
                    Fecha
                  </span>
                  <input
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="Ej. 25 dic 2026"
                    className="w-full rounded-xl border border-white/12 bg-black/30 px-3.5 py-2 text-sm text-realm-text placeholder:text-realm-muted/50 focus:border-realm-accent/60 focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-realm-muted">
                  Lugar
                </span>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Ej. Nuestra esquina favorita"
                  className="w-full rounded-xl border border-white/12 bg-black/30 px-3.5 py-2 text-sm text-realm-text placeholder:text-realm-muted/50 focus:border-realm-accent/60 focus:outline-none"
                />
              </label>

              <label className="block space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-realm-muted">
                  Nota al reverso
                </span>
                <textarea
                  rows={3}
                  value={backNote}
                  onChange={(e) => setBackNote(e.target.value)}
                  placeholder="Escribe algo que quieras guardar detrás de esta foto..."
                  className="w-full resize-none rounded-xl border border-white/12 bg-black/30 px-3.5 py-2 text-sm text-realm-text placeholder:text-realm-muted/50 focus:border-realm-accent/60 focus:outline-none"
                />
              </label>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/10 px-6 py-4">
              <button
                type="button"
                onClick={() => onClear(item.id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs text-realm-muted transition-colors hover:border-[#d6364c]/60 hover:text-[#f28b82]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Vaciar
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-white/15 px-4 py-2 text-xs text-realm-muted hover:text-realm-text"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-realm-text px-5 py-2 text-xs font-semibold text-realm-bg transition-transform hover:scale-[1.02] active:scale-95"
                >
                  Guardar
                </button>
              </div>
            </div>
          </motion.form>
        </div>
      )}
    </AnimatePresence>
  )
}

export default function PolaroidGallery() {
  const [filter, setFilter] = useState('Todos')
  const [editingItem, setEditingItem] = useState(null)
  const [storageWarning, setStorageWarning] = useState('')

  const [favorites, setFavorites] = useState(() =>
    readJsonStorage(
      FAV_STORAGE_KEY,
      POLAROIDS.filter((p) => p.favorite).map((p) => p.id)
    )
  )

  const [entries, setEntries] = useState(() => readJsonStorage(ENTRIES_STORAGE_KEY, {}))

  useEffect(() => {
    try {
      localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favorites))
    } catch {
      // Ignora errores de almacenamiento
    }
  }, [favorites])

  useEffect(() => {
    try {
      localStorage.setItem(ENTRIES_STORAGE_KEY, JSON.stringify(entries))
      setStorageWarning('')
    } catch {
      setStorageWarning('El navegador se quedó sin espacio para guardar la última foto. Prueba con una imagen más pequeña.')
    }
  }, [entries])

  const mergedItems = POLAROIDS.map((base) => {
    const custom = entries[base.id]
    return custom ? { ...base, ...custom } : base
  })

  const categories = ['Todos', 'Favoritos']
  const filtered = mergedItems.filter((item) => {
    if (filter === 'Favoritos') return favorites.includes(item.id)
    return true
  })

  const toggleFavorite = (id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const saveEntry = (id, data) => {
    setEntries((prev) => ({
      ...prev,
      [id]: { ...data, isEmpty: !data.image && !data.title && !data.backNote },
    }))
    setEditingItem(null)
  }

  const clearEntry = (id) => {
    setEntries((prev) => ({
      ...prev,
      [id]: { image: '', title: '', date: '', location: '', backNote: '', isEmpty: true },
    }))
    setEditingItem(null)
  }

  return (
    <div>
      {/* Filtros: únicamente Todos y Favoritos */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = filter === cat
            const count = cat === 'Favoritos' ? favorites.length : mergedItems.length
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'border-realm-accent/60 bg-realm-accent/15 text-realm-text'
                    : 'border-white/10 bg-white/[0.03] text-realm-muted hover:border-white/25 hover:text-realm-text'
                }`}
              >
                {cat === 'Favoritos' && (
                  <Heart
                    className={`h-3 w-3 ${active ? 'fill-realm-accent text-realm-accent' : ''}`}
                  />
                )}
                {cat}
                <span className="font-mono text-[10px] opacity-70">{count}</span>
              </button>
            )
          })}
        </div>

        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-realm-muted/80">
          Toca ♥ para favoritas · ✎ para editar
        </p>
      </div>

      {storageWarning && (
        <div className="mb-6 rounded-2xl border border-[#d6364c]/40 bg-[#d6364c]/10 px-4 py-3 text-xs text-[#f4ede3]">
          {storageWarning}
        </div>
      )}

      {/* Grilla Polaroid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <PolaroidItem
              key={item.id}
              item={item}
              isFav={favorites.includes(item.id)}
              onToggleFav={toggleFavorite}
              onEdit={setEditingItem}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-16 text-center">
          <Heart className="mx-auto h-7 w-7 text-realm-accent/60" />
          <p className="mt-3 font-serif italic text-2xl text-realm-text">
            Aún no hay favoritas guardadas
          </p>
          <p className="mt-1.5 text-sm text-realm-muted">
            Toca el corazón en cualquier foto para verla aquí.
          </p>
        </div>
      )}

      <EditSlotModal
        item={editingItem}
        onClose={() => setEditingItem(null)}
        onSave={saveEntry}
        onClear={clearEntry}
      />
    </div>
  )
}
