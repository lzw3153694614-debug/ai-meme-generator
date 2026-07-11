import { getTemplateByName } from '../data/templates.js'

/**
 * 在 Canvas 上绘制梗图
 * @param {HTMLCanvasElement} canvas - Canvas 元素
 * @param {string} templateName - 模板名称
 * @param {string} topText - 上方文字
 * @param {string} bottomText - 下方文字
 */
export function drawMeme(canvas, templateName, topText, bottomText) {
  const ctx = canvas.getContext('2d')
  const width = canvas.width
  const height = canvas.height

  const template = getTemplateByName(templateName)

  // ---- 1. 绘制毛玻璃背景 ----
  // 背景渐变
  const bgGrad = ctx.createLinearGradient(0, 0, width, height)
  bgGrad.addColorStop(0, template.bgColor)
  bgGrad.addColorStop(1, template.bgColorEnd)
  ctx.fillStyle = bgGrad
  ctx.fillRect(0, 0, width, height)

  // 玻璃质感叠加层
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)'
  ctx.fillRect(0, 0, width, height)

  // 光晕效果
  const glowGrad = ctx.createRadialGradient(
    width * 0.3, height * 0.3, 0,
    width * 0.3, height * 0.3, width * 0.6
  )
  glowGrad.addColorStop(0, 'rgba(255, 255, 255, 0.1)')
  glowGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = glowGrad
  ctx.fillRect(0, 0, width, height)

  // ---- 2. 绘制装饰性表情符号 ----
  ctx.save()
  ctx.font = '120px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.globalAlpha = 0.15
  ctx.fillText(template.emoji, width / 2, height / 2)
  ctx.restore()

  // ---- 3. 绘制边框（毛玻璃边框效果） ----
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)'
  ctx.lineWidth = 2
  ctx.strokeRect(10, 10, width - 20, height - 20)

  // ---- 4. 绘制上方文字（带描边） ----
  if (topText) {
    drawTextWithOutline(ctx, topText, width / 2, 70, width - 60, '#ffffff', '#000000', 36)
  }

  // ---- 5. 绘制中间的大号表情 ----
  ctx.save()
  ctx.font = '90px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.globalAlpha = 0.9
  ctx.fillText(template.emoji, width / 2, height / 2 - 20)
  ctx.restore()

  // ---- 6. 绘制下方文字（带描边） ----
  if (bottomText) {
    drawTextWithOutline(ctx, bottomText, width / 2, height - 65, width - 60, '#ffffff', '#000000', 30)
  }

  // ---- 7. 绘制模板名称标签 ----
  ctx.save()
  ctx.font = '14px "Noto Sans SC", sans-serif'
  ctx.textAlign = 'right'
  ctx.textBaseline = 'bottom'
  ctx.fillStyle = 'rgba(255, 255, 255, 0.4)'
  ctx.fillText(`模板: ${template.name}`, width - 20, height - 15)
  ctx.restore()
}

/**
 * 绘制带描边的文字（自动换行）
 */
function drawTextWithOutline(ctx, text, x, y, maxWidth, fillColor, strokeColor, fontSize) {
  ctx.save()
  ctx.font = `bold ${fontSize}px "Noto Sans SC", "Microsoft YaHei", sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  // 自动换行
  const chars = text.split('')
  const lines = []
  let currentLine = ''

  for (const char of chars) {
    const testLine = currentLine + char
    const metrics = ctx.measureText(testLine)
    if (metrics.width > maxWidth && currentLine !== '') {
      lines.push(currentLine)
      currentLine = char
    } else {
      currentLine = testLine
    }
  }
  if (currentLine) {
    lines.push(currentLine)
  }

  const lineHeight = fontSize * 1.4
  const totalHeight = lines.length * lineHeight
  const startY = y - totalHeight / 2 + lineHeight / 2

  lines.forEach((line, i) => {
    const lineY = startY + i * lineHeight

    // 描边
    ctx.strokeStyle = strokeColor
    ctx.lineWidth = 4
    ctx.lineJoin = 'round'
    ctx.strokeText(line, x, lineY)

    // 填充
    ctx.fillStyle = fillColor
    // 添加轻微阴影
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)'
    ctx.shadowBlur = 8
    ctx.fillText(line, x, lineY)
    ctx.shadowBlur = 0
  })

  ctx.restore()
}

/**
 * 生成梗图并返回数据 URL
 */
export function generateMemeImage(templateName, topText, bottomText) {
  const canvas = document.createElement('canvas')
  canvas.width = 500
  canvas.height = 500
  drawMeme(canvas, templateName, topText, bottomText)
  return canvas.toDataURL('image/png')
}
