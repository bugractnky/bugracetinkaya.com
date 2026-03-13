import { isValid, format, parse } from 'date-fns'
import * as XLSX from 'xlsx'
import type { NormalizedPolicyRecord, SupportedPolicyFileExtension } from './types'

const SUPPORTED_EXTENSIONS = new Set<SupportedPolicyFileExtension>(['csv', 'xlsx', 'xls'])
const DATE_FORMATS = [
  'yyyy-MM-dd',
  'dd.MM.yyyy',
  'd.MM.yyyy',
  'dd/MM/yyyy',
  'd/M/yyyy',
  'dd/MM/yy',
  'd/M/yy',
  'dd-MM-yyyy',
  'd-M-yyyy',
  'dd-MM-yy',
  'd-M-yy',
  'yyyy/MM/dd',
  'yyyy.MM.dd',
  'MM/dd/yyyy',
  'M/d/yyyy',
  'MM/dd/yy',
  'M/d/yy',
]

const FIELD_ALIASES: Record<keyof NormalizedPolicyRecord, string[]> = {
  ad_soyad: ['ad soyad', 'adsoyad', 'ad soyadi', 'isim', 'isim soyisim', 'isim soyad', 'musteri', 'musteri adi'],
  telefon: ['telefon', 'telefon no', 'telefon numarasi', 'telefon numarası', 'gsm', 'cep telefonu', 'cep telefonu', 'cep', 'mobile', 'phone'],
  police_no: ['police no', 'police numarasi', 'police numarası', 'police', 'poliçe no', 'poliçe numarası', 'policy no', 'policy number'],
  police_turu: ['police turu', 'poliçe türü', 'poliçe tipi', 'police tipi', 'urun', 'ürün', 'brans', 'branş', 'policy type'],
  bitis_tarihi: ['bitis tarihi', 'bitiş tarihi', 'bitis', 'vade bitis', 'vade bitiş', 'yenileme tarihi', 'expiry date', 'expiration date', 'end date'],
  iletisim_izni: [
    'iletisim izni',
    'iletişim izni',
    'iletisim_izni',
    'Iletisim_Izni',
    'izin',
    'onay',
    'contact consent',
    'consent',
    'sms izni',
    'whatsapp izni',
  ],
}

type ParsedPolicyFile = {
  data: NormalizedPolicyRecord[]
  skippedCount: number
  sourceFormat: SupportedPolicyFileExtension
}

type RawSheetRow = unknown[]

type SheetExtractionResult = {
  rows: Record<string, unknown>[]
  matchedFields: number
}

function normalizeTurkishCharacters(value: string) {
  return value
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/Ğ/g, 'g')
    .replace(/ş/g, 's')
    .replace(/Ş/g, 's')
    .replace(/ü/g, 'u')
    .replace(/Ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/Ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/Ç/g, 'c')
}

function normalizeHeader(value: string) {
  return normalizeTurkishCharacters(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

function normalizeText(value: unknown) {
  if (value === null || value === undefined) {
    return null
  }

  const text = String(value).trim().replace(/\s+/g, ' ')
  return text ? text : null
}

function normalizePhone(value: unknown) {
  const text = normalizeText(value)

  if (!text) {
    return null
  }

  const digits = text.replace(/\D/g, '')

  if (!digits) {
    return text
  }

  if (digits.startsWith('0090')) {
    return digits.slice(2)
  }

  if (digits.startsWith('90')) {
    return digits
  }

  if (digits.startsWith('0') && digits.length === 11) {
    return `90${digits.slice(1)}`
  }

  if (digits.startsWith('5') && digits.length === 10) {
    return `90${digits}`
  }

  return digits
}

function normalizeConsent(value: unknown) {
  const text = normalizeText(value)

  if (!text) {
    return null
  }

  const normalized = normalizeTurkishCharacters(text)
    .toLowerCase()
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  const truthyValues = new Set([
    'yes',
    'evet',
    'true',
    '1',
    'on',
    'izin',
    'onay',
    'var',
    'izinli',
    'onayli',
    'sms izni',
    'whatsapp izni',
    'contact consent',
    'consent',
  ])
  const falsyValues = new Set([
    'no',
    'hayir',
    'false',
    '0',
    'off',
    'red',
    'yok',
    'izinsiz',
    'izin yok',
    'onay yok',
  ])

  if (truthyValues.has(normalized)) {
    return 'evet'
  }

  if (falsyValues.has(normalized)) {
    return 'hayir'
  }

  return normalized
}

function normalizeDate(value: unknown) {
  if (value instanceof Date && isValid(value)) {
    return format(value, 'yyyy-MM-dd')
  }

  if (typeof value === 'number') {
    const excelDate = XLSX.SSF.parse_date_code(value)

    if (excelDate) {
      return format(new Date(Date.UTC(excelDate.y, excelDate.m - 1, excelDate.d)), 'yyyy-MM-dd')
    }
  }

  const text = normalizeText(value)

  if (!text) {
    return null
  }

  const firstToken = text.split(' ')[0]

  if (/^\d{4}-\d{2}-\d{2}$/.test(firstToken)) {
    const isoDate = new Date(`${firstToken}T00:00:00Z`)
    return isValid(isoDate) ? format(isoDate, 'yyyy-MM-dd') : null
  }

  for (const dateFormat of DATE_FORMATS) {
    const parsedDate = parse(firstToken, dateFormat, new Date())

    if (isValid(parsedDate)) {
      if (parsedDate.getFullYear() < 100) {
        parsedDate.setFullYear(parsedDate.getFullYear() + 2000)
      }

      return format(parsedDate, 'yyyy-MM-dd')
    }
  }

  return null
}

function getFileExtension(fileName: string): SupportedPolicyFileExtension {
  const extension = fileName.split('.').pop()?.toLowerCase() as SupportedPolicyFileExtension | undefined

  if (!extension || !SUPPORTED_EXTENSIONS.has(extension)) {
    throw new Error('Yalnızca CSV, XLS veya XLSX dosyaları yüklenebilir.')
  }

  return extension
}

function buildFieldMap(headers: string[]) {
  const aliasLookup = new Map<string, keyof NormalizedPolicyRecord>()

  for (const [field, aliases] of Object.entries(FIELD_ALIASES) as Array<[
    keyof NormalizedPolicyRecord,
    string[],
  ]>) {
    for (const alias of aliases) {
      aliasLookup.set(normalizeHeader(alias), field)
    }
  }

  const fieldMap: Partial<Record<keyof NormalizedPolicyRecord, string>> = {}

  for (const header of headers) {
    const field = aliasLookup.get(normalizeHeader(header))

    if (field && !fieldMap[field]) {
      fieldMap[field] = header
    }
  }

  return fieldMap
}

function findBestHeaderRow(rawRows: RawSheetRow[]) {
  let bestMatch = {
    rowIndex: -1,
    matchedFields: 0,
    fieldMap: {} as Partial<Record<keyof NormalizedPolicyRecord, string>>,
  }

  for (let rowIndex = 0; rowIndex < rawRows.length; rowIndex += 1) {
    const candidateHeaders = rawRows[rowIndex]
      .map((cell) => normalizeText(cell))
      .filter((cell): cell is string => Boolean(cell))

    if (!candidateHeaders.length) {
      continue
    }

    const fieldMap = buildFieldMap(candidateHeaders)
    const matchedFields = Object.keys(fieldMap).length

    if (matchedFields > bestMatch.matchedFields) {
      bestMatch = {
        rowIndex,
        matchedFields,
        fieldMap,
      }
    }
  }

  return bestMatch
}

function extractRowsFromSheet(sheet: XLSX.WorkSheet): SheetExtractionResult {
  const rawRows = XLSX.utils.sheet_to_json<RawSheetRow>(sheet, {
    header: 1,
    defval: '',
    raw: false,
    blankrows: false,
  })

  if (!rawRows.length) {
    return { rows: [], matchedFields: 0 }
  }

  const bestHeader = findBestHeaderRow(rawRows)

  if (bestHeader.rowIndex === -1 || bestHeader.matchedFields < 2) {
    return { rows: [], matchedFields: bestHeader.matchedFields }
  }

  const headers = rawRows[bestHeader.rowIndex].map((cell) => normalizeText(cell) || '')
  const rows = rawRows
    .slice(bestHeader.rowIndex + 1)
    .map((row) => {
      const record: Record<string, unknown> = {}

      headers.forEach((header, index) => {
        if (!header) {
          return
        }

        record[header] = row[index] ?? ''
      })

      return record
    })
    .filter((row) => Object.keys(row).length > 0)

  return {
    rows,
    matchedFields: bestHeader.matchedFields,
  }
}

function hasMeaningfulData(record: NormalizedPolicyRecord) {
  return Object.values(record).some(Boolean)
}

function mapRow(
  row: Record<string, unknown>,
  fieldMap: Partial<Record<keyof NormalizedPolicyRecord, string>>
): NormalizedPolicyRecord {
  return {
    ad_soyad: normalizeText(fieldMap.ad_soyad ? row[fieldMap.ad_soyad] : null),
    telefon: normalizePhone(fieldMap.telefon ? row[fieldMap.telefon] : null),
    police_no: normalizeText(fieldMap.police_no ? row[fieldMap.police_no] : null),
    police_turu: normalizeText(fieldMap.police_turu ? row[fieldMap.police_turu] : null),
    bitis_tarihi: normalizeDate(fieldMap.bitis_tarihi ? row[fieldMap.bitis_tarihi] : null),
    iletisim_izni: normalizeConsent(fieldMap.iletisim_izni ? row[fieldMap.iletisim_izni] : null),
  }
}

export function parsePolicyFile(input: { buffer: Buffer; fileName: string }): ParsedPolicyFile {
  const sourceFormat = getFileExtension(input.fileName)
  const workbook =
    sourceFormat === 'csv'
      ? XLSX.read(input.buffer.toString('utf8').replace(/^\uFEFF/, ''), {
          type: 'string',
          cellDates: true,
          raw: false,
        })
      : XLSX.read(input.buffer, {
          type: 'buffer',
          cellDates: true,
          raw: false,
        })
  if (!workbook.SheetNames.length) {
    throw new Error('Dosya içinde okunabilir bir sayfa bulunamadı.')
  }

  let rows: Record<string, unknown>[] = []
  let bestMatchedFields = 0

  for (const sheetName of workbook.SheetNames) {
    const extraction = extractRowsFromSheet(workbook.Sheets[sheetName])

    if (extraction.matchedFields > bestMatchedFields) {
      rows = extraction.rows
      bestMatchedFields = extraction.matchedFields
    }
  }

  if (!rows.length) {
    return {
      data: [],
      skippedCount: 0,
      sourceFormat,
    }
  }

  const headers = Array.from(new Set(rows.flatMap((row) => Object.keys(row))))
  const fieldMap = buildFieldMap(headers)

  if (!Object.keys(fieldMap).length) {
    throw new Error('Beklenen kolonlar bulunamadı. Ad soyad, telefon, poliçe no, poliçe türü ve bitiş tarihi kolonlarını kontrol edin.')
  }

  const data: NormalizedPolicyRecord[] = []
  let skippedCount = 0

  for (const row of rows) {
    const normalizedRow = mapRow(row, fieldMap)

    if (!hasMeaningfulData(normalizedRow)) {
      skippedCount += 1
      continue
    }

    data.push(normalizedRow)
  }

  return {
    data,
    skippedCount,
    sourceFormat,
  }
}

export function isSupportedPolicyFileName(fileName: string) {
  try {
    getFileExtension(fileName)
    return true
  } catch {
    return false
  }
}
