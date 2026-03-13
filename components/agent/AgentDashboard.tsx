import { useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { CalendarClock, FileSpreadsheet, LogOut, UploadCloud } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import type { PolicyDatasetSummary } from '@/lib/agent/types'

type AgentDashboardProps = {
  initialSummary: PolicyDatasetSummary
  storageDriver: string
}

type FeedbackState = {
  tone: 'success' | 'error'
  message: string
} | null

function formatDate(value: string | null) {
  if (!value) {
    return 'Henüz yükleme yapılmadı'
  }

  try {
    return new Intl.DateTimeFormat('tr-TR', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(value))
  } catch {
    return value
  }
}

function formatPreviewValue(value: string | null) {
  return value || '-'
}

export function AgentDashboard({ initialSummary, storageDriver }: AgentDashboardProps) {
  const router = useRouter()
  const [summary, setSummary] = useState(initialSummary)
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<FeedbackState>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const storageLabel = useMemo(() => {
    if (storageDriver === 'redis') return 'Vercel Redis'
    if (storageDriver === 'blob') return 'Vercel Blob'
    if (storageDriver === 'file') return 'Yerel dosya depolama'
    return 'Yapılandırılmadı'
  }, [storageDriver])

  const handleUpload = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const fileInput = form.elements.namedItem('file') as HTMLInputElement | null
    const file = fileInput?.files?.[0]

    if (!file) {
      setFeedback({ tone: 'error', message: 'Lütfen CSV, XLS veya XLSX dosyası seçin.' })
      return
    }

    setFeedback(null)
    setIsUploading(true)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/acente/upload', {
        method: 'POST',
        body: formData,
      })

      const result = (await response.json()) as {
        success?: boolean
        message?: string
        summary?: PolicyDatasetSummary
      }

      if (!response.ok || !result.success || !result.summary) {
        setFeedback({ tone: 'error', message: result.message || 'Dosya yüklenemedi.' })
        return
      }

      setSummary(result.summary)
      setSelectedFileName(file.name)
      setFeedback({ tone: 'success', message: result.message || 'Dosya başarıyla işlendi.' })
      form.reset()
    } catch {
      setFeedback({ tone: 'error', message: 'Yükleme isteği sırasında bir hata oluştu.' })
    } finally {
      setIsUploading(false)
    }
  }

  const handleLogout = async () => {
    setIsLoggingOut(true)

    try {
      await fetch('/api/acente/logout', { method: 'POST' })
    } finally {
      await router.push('/acente-giris')
      setIsLoggingOut(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)] sm:flex-row sm:items-end sm:justify-between sm:p-8">
        <div className="space-y-3">
          <span className="inline-flex w-fit rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-sky-100">
            Acente Paneli
          </span>
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Günlük poliçe verisini yönetin</h1>
            <p className="max-w-2xl text-sm leading-6 text-white/65 sm:text-base">
              Son yüklenen veri seti güvenli şekilde saklanır ve n8n akışları tarafından korumalı endpoint üzerinden okunur.
            </p>
          </div>
        </div>

        <Button type="button" variant="ghost" className="w-full sm:w-auto" onClick={handleLogout} disabled={isLoggingOut}>
          <LogOut className="h-4 w-4" />
          {isLoggingOut ? 'Çıkış yapılıyor...' : 'Çıkış yap'}
        </Button>
      </div>

      {feedback ? (
        <div
          className={[
            'rounded-2xl border px-4 py-3 text-sm',
            feedback.tone === 'success'
              ? 'border-emerald-400/20 bg-emerald-500/10 text-emerald-50'
              : 'border-red-400/20 bg-red-500/10 text-red-50',
          ].join(' ')}
        >
          {feedback.message}
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.9fr]">
        <Card className="overflow-hidden">
          <CardHeader className="space-y-2">
            <div className="flex items-center gap-3 text-white">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sky-100">
                <UploadCloud className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Dosya Yükle</h2>
                <p className="text-sm text-white/60">Güncel müşteri ve poliçe listesini yükleyin.</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form className="space-y-5" onSubmit={handleUpload}>
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-white/15 bg-black/20 px-6 py-10 text-center transition hover:border-sky-400/40 hover:bg-sky-400/5">
                <UploadCloud className="mb-4 h-8 w-8 text-sky-100" />
                <span className="text-base font-medium text-white">CSV, XLS veya XLSX seçin</span>
                <span className="mt-2 text-sm text-white/55">Yüklenen dosya parse edilir ve güncel veri seti olarak kaydedilir.</span>
                <span className="mt-4 text-xs uppercase tracking-[0.18em] text-white/40">
                  {selectedFileName || 'Maksimum 10 MB'}
                </span>
                <input
                  type="file"
                  name="file"
                  accept=".csv,.xls,.xlsx"
                  className="sr-only"
                  onChange={(event) => setSelectedFileName(event.target.files?.[0]?.name || null)}
                />
              </label>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-sm leading-6 text-white/55">
                  Depolama sürücüsü: <span className="font-medium text-white/85">{storageLabel}</span>
                </div>
                <Button type="submit" variant="primary" size="lg" disabled={isUploading}>
                  {isUploading ? 'Yükleniyor...' : 'Dosyayı işle'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="space-y-2">
            <div className="flex items-center gap-3 text-white">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-emerald-100">
                <FileSpreadsheet className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Son Yüklenen Dosya</h2>
                <p className="text-sm text-white/60">Sistemde aktif olan güncel veri seti.</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="text-xs uppercase tracking-[0.18em] text-white/40">Durum</div>
              <div className="mt-2 inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-sm font-medium text-emerald-100">
                {summary.fileName ? 'Başarılı' : 'Bekleniyor'}
              </div>
            </div>

            <div className="grid gap-3 text-sm text-white/70">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-white/40">Dosya adı</div>
                <div className="mt-2 break-words font-medium text-white">{summary.fileName || 'Henüz dosya yüklenmedi'}</div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/40">
                  <CalendarClock className="h-3.5 w-3.5" />
                  Yüklenme tarihi
                </div>
                <div className="mt-2 font-medium text-white">{formatDate(summary.updatedAt)}</div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-white/40">Kayıt sayısı</div>
                <div className="mt-2 font-medium text-white">{summary.count}</div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-white/40">Atlanan satır</div>
                <div className="mt-2 font-medium text-white">{summary.skippedCount}</div>
              </div>
            </div>

            {summary.previewRecord ? (
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-white/40">Örnek kayıt</div>
                <div className="mt-3 grid gap-3 text-sm text-white/70">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.16em] text-white/35">Ad Soyad</div>
                    <div className="mt-1 font-medium text-white">{formatPreviewValue(summary.previewRecord.ad_soyad)}</div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.16em] text-white/35">Telefon</div>
                    <div className="mt-1 font-medium text-white">{formatPreviewValue(summary.previewRecord.telefon)}</div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.16em] text-white/35">Poliçe Türü</div>
                    <div className="mt-1 font-medium text-white">{formatPreviewValue(summary.previewRecord.police_turu)}</div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.16em] text-white/35">Bitiş Tarihi</div>
                    <div className="mt-1 font-medium text-white">{formatPreviewValue(summary.previewRecord.bitis_tarihi)}</div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.16em] text-white/35">İletişim İzni</div>
                    <div className="mt-1 font-medium text-white">{formatPreviewValue(summary.previewRecord.iletisim_izni)}</div>
                  </div>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
