import type { NextApiRequest, NextApiResponse } from 'next'
import { promises as fs } from 'node:fs'
import formidable, { type File as FormidableFile, type Files } from 'formidable'
import { ensureAgentAuth } from '@/lib/agent/auth'
import { isSupportedPolicyFileName, parsePolicyFile } from '@/lib/agent/parser'
import { toPolicyDatasetSummary, writePolicyDataset } from '@/lib/agent/storage'
import type { PolicyDataset } from '@/lib/agent/types'

export const config = {
  api: {
    bodyParser: false,
  },
}

function parseForm(req: NextApiRequest) {
  const form = formidable({
    multiples: false,
    maxFiles: 1,
    allowEmptyFiles: false,
    maxFileSize: 10 * 1024 * 1024,
  })

  return new Promise<{ files: Files }>((resolve, reject) => {
    form.parse(req, (error, _fields, files) => {
      if (error) {
        reject(error)
        return
      }

      resolve({ files })
    })
  })
}

function getFirstFile(files: Files) {
  const fileEntry = files.file || Object.values(files)[0]

  if (Array.isArray(fileEntry)) {
    return fileEntry[0] || null
  }

  return (fileEntry as FormidableFile | undefined) || null
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed.' })
  }

  if (!ensureAgentAuth(req, res)) {
    return
  }

  let file: FormidableFile | null = null

  try {
    const { files } = await parseForm(req)
    file = getFirstFile(files)

    if (!file?.originalFilename) {
      return res.status(400).json({ success: false, message: 'Yüklenecek dosya bulunamadı.' })
    }

    if (!isSupportedPolicyFileName(file.originalFilename)) {
      return res.status(400).json({ success: false, message: 'Yalnızca CSV, XLS veya XLSX dosyaları kabul edilir.' })
    }

    const buffer = await fs.readFile(file.filepath)
    const parsedFile = parsePolicyFile({
      buffer,
      fileName: file.originalFilename,
    })

    const dataset: PolicyDataset = {
      fileName: file.originalFilename,
      sourceFormat: parsedFile.sourceFormat,
      updatedAt: new Date().toISOString(),
      count: parsedFile.data.length,
      skippedCount: parsedFile.skippedCount,
      data: parsedFile.data,
    }

    await writePolicyDataset(dataset)

    return res.status(200).json({
      success: true,
      message: 'Dosya başarıyla yüklendi ve güncel veri seti güncellendi.',
      summary: toPolicyDatasetSummary(dataset),
    })
  } catch (error) {
    console.error('Agent upload error:', error)

    return res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Dosya yükleme sırasında bir hata oluştu.',
    })
  } finally {
    if (file?.filepath) {
      await fs.unlink(file.filepath).catch(() => undefined)
    }
  }
}
