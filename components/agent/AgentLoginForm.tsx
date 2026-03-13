import { useState } from 'react'
import { useRouter } from 'next/router'
import { LockKeyhole, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'

export function AgentLoginForm() {
  const router = useRouter()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/acente/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      })

      const result = (await response.json()) as { success?: boolean; message?: string }

      if (!response.ok) {
        setError(result.message || 'Giriş sırasında bir hata oluştu.')
        return
      }

      await router.push('/acente-panel')
    } catch {
      setError('Giriş isteği gönderilemedi. Lütfen tekrar deneyin.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.2),transparent_45%),radial-gradient(circle_at_bottom,rgba(16,185,129,0.12),transparent_40%)]" />
      <CardHeader className="relative space-y-4">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-200">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Acente Girişi</h1>
          <p className="max-w-lg text-sm leading-6 text-white/65 sm:text-base">
            Yetkili sigorta acenteleri için güvenli oturum alanı. Giriş yaptıktan sonra günlük poliçe listesini yükleyebilir ve güncel veri setini yönetebilirsiniz.
          </p>
        </div>
      </CardHeader>

      <CardContent className="relative space-y-6">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block space-y-2 text-sm text-white/80">
            <span>Kullanıcı adı</span>
            <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 shadow-inner shadow-black/10">
              <input
                type="text"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
                placeholder="acente kullanıcısı"
                required
              />
            </div>
          </label>

          <label className="block space-y-2 text-sm text-white/80">
            <span>Şifre</span>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 shadow-inner shadow-black/10">
              <LockKeyhole className="h-4 w-4 text-white/40" />
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
                placeholder="şifrenizi girin"
                required
              />
            </div>
          </label>

          {error ? (
            <div className="rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-100">
              {error}
            </div>
          ) : null}

          <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Giriş yapılıyor...' : 'Giriş yap'}
          </Button>
        </form>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm leading-6 text-white/60">
          Desteklenen dosyalar: <span className="font-medium text-white/85">CSV, XLS, XLSX</span>
        </div>
      </CardContent>
    </Card>
  )
}
