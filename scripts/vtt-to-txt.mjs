#!/usr/bin/env node
/**
 * Convert a WebVTT (.vtt) subtitle/caption file into a plain-text transcript.
 *
 * Usage:
 *   node scripts/vtt-to-txt.mjs [--join] <input.vtt> [output.txt]
 *
 * License: MIT (Ginyo Technologies Limited)
 */

import { readFileSync, writeFileSync } from 'node:fs'

const args = process.argv.slice(2)
const joinLines = args.includes('--join')
const positional = args.filter((arg) => !arg.startsWith('--'))

if (positional.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.error('Usage: node scripts/vtt-to-txt.mjs [--join] <input.vtt> [output.txt]')
  process.exit(positional.length === 0 ? 1 : 0)
}

const [inputPath, outputPath] = positional
const raw = readFileSync(inputPath, 'utf8').replace(/^\uFEFF/, '')
const blocks = raw.replace(/\r\n?/g, '\n').split(/\n{2,}/)

const lines = []
for (const block of blocks) {
  const trimmed = block.trim()
  if (!trimmed) continue
  if (/^(WEBVTT|NOTE\b|STYLE\b|REGION\b)/.test(trimmed)) continue

  const blockLines = trimmed.split('\n')
  const timingIndex = blockLines.findIndex((line) => line.includes('-->'))
  const textLines = timingIndex >= 0 ? blockLines.slice(timingIndex + 1) : blockLines

  for (const line of textLines) {
    const cleaned = line
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .trim()

    if (!cleaned) continue
    if (lines[lines.length - 1] === cleaned) continue
    lines.push(cleaned)
  }
}

const output = (joinLines ? lines.join(' ') : lines.join('\n')) + (lines.length ? '\n' : '')

if (outputPath) {
  writeFileSync(outputPath, output, 'utf8')
} else {
  process.stdout.write(output)
}
