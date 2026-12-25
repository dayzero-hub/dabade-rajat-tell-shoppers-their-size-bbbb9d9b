// Reads the sample data in data/. The Define ticket turns this into real tools.
import { readFileSync } from 'node:fs'
import path from 'node:path'

// Returns the raw lines of a CSV in data/, header first.
// TODO (Define ticket): parse quoted fields properly and return typed rows — a naive split(',')
// breaks on fields that contain commas.
export function readCsvLines(file: 'myntra-sample-size-charts.csv' | 'myntra-sample-returns.csv'): string[] {
  const text = readFileSync(path.join(process.cwd(), 'data', file), 'utf8')
  return text.split(/\r?\n/).filter((line) => line.trim() !== '')
}
