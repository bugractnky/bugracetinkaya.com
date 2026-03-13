import { get as getBlob, put as putBlob } from '@vercel/blob'
import { Redis } from '@upstash/redis'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { ensureNormalizedPolicyRecord, type PolicyDataset, type PolicyDatasetSummary } from './types'

const DATASET_STORAGE_KEY = 'acente:current-policy-dataset'
const DATA_FILE_PATH = path.join(process.cwd(), '.data', 'acente', 'current-policy-dataset.json')
const DATA_BLOB_PATHNAME = 'acente/current-policy-dataset.json'

type StorageDriver = 'redis' | 'blob' | 'file' | 'unconfigured'

function isVercelRuntime() {
  return process.env.VERCEL === '1' || Boolean(process.env.VERCEL_ENV)
}

function hasRedisConfig() {
  return Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN)
}

function hasBlobConfig() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN)
}

function resolveStorageDriver(): StorageDriver {
  const requestedDriver = process.env.POLICY_STORAGE_DRIVER?.toLowerCase()

  if (requestedDriver === 'redis') {
    return hasRedisConfig() ? 'redis' : 'unconfigured'
  }

  if (requestedDriver === 'blob') {
    return hasBlobConfig() ? 'blob' : 'unconfigured'
  }

  if (requestedDriver === 'file') {
    if (isVercelRuntime()) {
      return hasBlobConfig() ? 'blob' : 'unconfigured'
    }

    return 'file'
  }

  if (hasRedisConfig()) {
    return 'redis'
  }

  if (hasBlobConfig()) {
    return 'blob'
  }

  if (isVercelRuntime()) {
    return 'unconfigured'
  }

  return 'file'
}

function getRedisClient() {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN

  if (!url || !token) {
    throw new Error('Redis storage için UPSTASH_REDIS_REST_URL ve UPSTASH_REDIS_REST_TOKEN gerekli.')
  }

  return new Redis({ url, token })
}

async function readFromFile() {
  try {
    const fileContent = await fs.readFile(DATA_FILE_PATH, 'utf8')
    return JSON.parse(fileContent) as PolicyDataset
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return null
    }

    throw error
  }
}

async function writeToFile(dataset: PolicyDataset) {
  await fs.mkdir(path.dirname(DATA_FILE_PATH), { recursive: true })
  await fs.writeFile(DATA_FILE_PATH, JSON.stringify(dataset, null, 2), 'utf8')
}

async function readFromBlob() {
  const response = await getBlob(DATA_BLOB_PATHNAME, {
    access: 'private',
  })

  if (!response || response.statusCode !== 200 || !response.stream) {
    return null
  }

  return (await new Response(response.stream).json()) as PolicyDataset
}

async function writeToBlob(dataset: PolicyDataset) {
  await putBlob(DATA_BLOB_PATHNAME, JSON.stringify(dataset, null, 2), {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json; charset=utf-8',
  })
}

export function getPolicyStorageDriver() {
  return resolveStorageDriver()
}

export async function readPolicyDataset() {
  const driver = resolveStorageDriver()

  if (driver === 'redis') {
    return (await getRedisClient().get<PolicyDataset>(DATASET_STORAGE_KEY)) || null
  }

  if (driver === 'blob') {
    return readFromBlob()
  }

  if (driver === 'file') {
    return readFromFile()
  }

  return null
}

export async function writePolicyDataset(dataset: PolicyDataset) {
  const driver = resolveStorageDriver()

  if (driver === 'redis') {
    await getRedisClient().set(DATASET_STORAGE_KEY, dataset)
    return
  }

  if (driver === 'blob') {
    await writeToBlob(dataset)
    return
  }

  if (driver === 'file') {
    await writeToFile(dataset)
    return
  }

  throw new Error('Kalıcı storage yapılandırılmadı. Vercel için Blob veya Redis bağlayın ya da POLICY_STORAGE_DRIVER ayarını güncelleyin.')
}

export function toPolicyDatasetSummary(dataset: PolicyDataset | null): PolicyDatasetSummary {
  if (!dataset) {
    return {
      fileName: null,
      sourceFormat: null,
      updatedAt: null,
      count: 0,
      skippedCount: 0,
      previewRecord: null,
    }
  }

  return {
    fileName: dataset.fileName,
    sourceFormat: dataset.sourceFormat,
    updatedAt: dataset.updatedAt,
    count: dataset.count,
    skippedCount: dataset.skippedCount,
    previewRecord: dataset.data.length ? ensureNormalizedPolicyRecord(dataset.data[0]) : null,
  }
}
