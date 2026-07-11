/**
 * 梗图模板配置
 * 每个模板包含：
 * - id: 唯一标识
 * - name: 模板名称
 * - bgColor: 背景渐变起始色
 * - bgColorEnd: 背景渐变结束色
 * - emoji: 表情符号用于预览
 * - desc: 简短描述
 */

export const memeTemplates = [
  {
    id: 'golden-retriever',
    name: '金毛叹气',
    bgColor: '#f39c12',
    bgColorEnd: '#e67e22',
    emoji: '🐕',
    desc: '对生活无奈',
  },
  {
    id: 'black-question',
    name: '黑人问号',
    bgColor: '#2c3e50',
    bgColorEnd: '#7f8c8d',
    emoji: '❓',
    desc: '满脸困惑',
  },
  {
    id: 'panda-head',
    name: '熊猫头',
    bgColor: '#2d3436',
    bgColorEnd: '#636e72',
    emoji: '🐼',
    desc: '无语/尴尬',
  },
  {
    id: 'cat-shock',
    name: '猫猫震惊',
    bgColor: '#e74c3c',
    bgColorEnd: '#c0392b',
    emoji: '😱',
    desc: '震惊不已',
  },
  {
    id: 'dog-confused',
    name: '狗头疑惑',
    bgColor: '#8e44ad',
    bgColorEnd: '#9b59b6',
    emoji: '🤔',
    desc: '搞不懂',
  },
  {
    id: 'sweat-soybean',
    name: '黄豆流汗',
    bgColor: '#f1c40f',
    bgColorEnd: '#f39c12',
    emoji: '😅',
    desc: '尴尬无语',
  },
  {
    id: 'facepalm-laugh',
    name: '捂脸笑哭',
    bgColor: '#e67e22',
    bgColorEnd: '#d35400',
    emoji: '🤣',
    desc: '又好笑又无奈',
  },
  {
    id: 'cracked',
    name: '裂开',
    bgColor: '#34495e',
    bgColorEnd: '#2c3e50',
    emoji: '💔',
    desc: '心态崩了',
  },
  {
    id: 'dog-shake-head',
    name: '狗看了都摇头',
    bgColor: '#16a085',
    bgColorEnd: '#1abc9c',
    emoji: '🐶',
    desc: '离谱无语',
  },
  {
    id: 'panda-cry',
    name: '熊猫头流泪',
    bgColor: '#2980b9',
    bgColorEnd: '#3498db',
    emoji: '😭',
    desc: '悲伤破防',
  },
]

/**
 * 根据模板名称查找模板配置
 */
export function getTemplateByName(name) {
  return memeTemplates.find(
    (t) => t.name === name || t.name.includes(name) || name.includes(t.name)
  ) || memeTemplates[2] // 默认返回熊猫头
}

/**
 * 获取模板显示名称的标准化映射
 */
export function normalizeTemplateName(name) {
  const exactMatch = memeTemplates.find((t) => t.name === name)
  if (exactMatch) return exactMatch.name

  // 模糊匹配
  for (const t of memeTemplates) {
    if (name.includes(t.name) || t.name.includes(name)) {
      return t.name
    }
  }

  return '熊猫头' // 默认
}
