export type NormalizedPolicyRecord = {
  ad_soyad: string | null
  telefon: string | null
  police_no: string | null
  police_turu: string | null
  bitis_tarihi: string | null
  iletisim_izni: string | null
}

export type SupportedPolicyFileExtension = 'csv' | 'xlsx' | 'xls'

export type PolicyDataset = {
  fileName: string
  sourceFormat: SupportedPolicyFileExtension
  updatedAt: string
  count: number
  skippedCount: number
  data: NormalizedPolicyRecord[]
}

export type PolicyDatasetSummary = {
  fileName: string | null
  sourceFormat: SupportedPolicyFileExtension | null
  updatedAt: string | null
  count: number
  skippedCount: number
  previewRecord: NormalizedPolicyRecord | null
}

export function ensureNormalizedPolicyRecord(
  record?: Partial<NormalizedPolicyRecord> | null
): NormalizedPolicyRecord {
  return {
    ad_soyad: record?.ad_soyad ?? null,
    telefon: record?.telefon ?? null,
    police_no: record?.police_no ?? null,
    police_turu: record?.police_turu ?? null,
    bitis_tarihi: record?.bitis_tarihi ?? null,
    iletisim_izni: record?.iletisim_izni ?? null,
  }
}
