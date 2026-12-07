export function field(size = 11) {
  const c = (size - 1) / 2
  const k = Math.round(c / 3)
  const r = c >= 10 ? 1 : 0
  const rows = []
  for (let y = 0; y < size; y++) {
    let row = ''
    for (let x = 0; x < size; x++) {
      const dx = Math.abs(x - c)
      const dy = Math.abs(y - c)
      const d = dx + dy
      if (d === c || (c >= 10 && d === c - 3)) row += 'a'
      else if (d < c && (dx === 0 || dy === 0)) row += 'b'
      else if (Math.abs(dx - k) + Math.abs(dy - k) <= r) row += 'b'
      else row += '.'
    }
    rows.push(row)
  }
  return rows
}

export function band(length, motif = 11) {
  const gap = 4
  const border = 3
  const bead = 5
  const step = motif + gap
  const height = motif + border * 2
  const rows = Array.from({ length: height }, () => Array(length).fill('.'))
  for (let x = 0; x < length; x++) {
    rows[0][x] = 'b'
    rows[height - 1][x] = 'b'
    if (x % 2 === 0) {
      rows[1][x] = 'a'
      rows[height - 2][x] = 'a'
    }
  }
  const star = field(motif)
  const small = field(bead)
  const beadTop = border + Math.floor((motif - bead) / 2)
  const offset = Math.floor(((length - motif) % step) / 2)
  for (let ox = offset; ox + motif <= length; ox += step) {
    star.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== '.') rows[y + border][ox + x] = ch }))
    const sx = ox + motif + Math.floor((gap - bead) / 2)
    if (sx + bead < length) {
      small.forEach((row, y) => [...row].forEach((ch, x) => {
        if (ch !== '.') rows[y + beadTop][sx + x] = ch === 'a' ? 'b' : 'a'
      }))
    }
  }
  return rows.map((r) => r.join(''))
}

export function ring(radius, spacing, size) {
  const count = Math.round((2 * Math.PI * radius) / spacing)
  let d = ''
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2
    const x = radius * Math.cos(angle)
    const y = radius * Math.sin(angle)
    const a = (x - size).toFixed(1)
    const b = (x + size).toFixed(1)
    const c = (y - size).toFixed(1)
    const e = (y + size).toFixed(1)
    d += `M${a} ${c}L${b} ${e}M${b} ${c}L${a} ${e}`
  }
  return d
}

export function columns(rows, cell, span = 1) {
  const width = rows[0].length
  const list = []
  for (let start = 0; start < width; start += span) {
    const end = Math.min(start + span, width)
    const paths = { a: '', b: '' }
    for (let x = start; x < end; x++) {
      rows.forEach((row, y) => {
        const ch = row[x]
        if (!(ch in paths)) return
        const x0 = x * cell + cell * 0.15
        const y0 = y * cell + cell * 0.15
        const x1 = x0 + cell * 0.7
        const y1 = y0 + cell * 0.7
        paths[ch] += `M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}M${x1.toFixed(1)} ${y0.toFixed(1)}L${x0.toFixed(1)} ${y1.toFixed(1)}`
      })
    }
    const x = (start + end - 1) / 2
    for (const [color, d] of Object.entries(paths)) if (d) list.push({ x, color, d })
  }
  return list
}
