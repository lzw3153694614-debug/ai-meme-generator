const API_URL = 'https://api.deepseek.com/v1/chat/completions'

/**
 * 调用 DeepSeek API 生成梗图内容
 * @param {string} userTheme - 用户输入的脑洞主题
 * @returns {Promise<{template: string, topText: string, bottomText: string}>}
 */
export async function generateMemeContent(userTheme) {
  const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY

  if (!apiKey) {
    throw new Error('请先配置 DeepSeek API Key！请在项目根目录创建 .env 文件，设置 VITE_DEEPSEEK_API_KEY=你的API密钥')
  }

  const systemPrompt = `你是一个创意梗图生成专家。根据用户提供的"脑洞主题"，发挥创意，生成对应的梗图内容。

请严格按照以下 JSON 格式返回结果，不要包含任何其他文字：
{
  "template": "模板名称",
  "topText": "上方文字",
  "bottomText": "下方文字"
}

可用的梗图模板名称（选择最契合主题的一个）：
- 金毛叹气 - 对生活无奈的场景
- 黑人问号 - 困惑、不理解
- 熊猫头 - 无语、尴尬
- 猫猫震惊 - 震惊、难以置信
- 狗头疑惑 - 疑惑、搞不懂
- 黄豆流汗 - 尴尬、无语
- 捂脸笑哭 - 又好笑又无奈
- 裂开 - 心态崩了
- 狗看了都摇头 - 离谱、无语
- 熊猫头流泪 - 悲伤、破防

要求：
1. topText（上方文字）：简短有力，像是梗图上的大号标题，通常是对场景的概括或发问
2. bottomText（下方文字）：神吐槽，幽默犀利，让人会心一笑
3. template：从上述列表中选择最合适的模板名称
4. 内容要贴切用户的脑洞主题，有创意有趣味`

  const userPrompt = `脑洞主题：${userTheme}

请根据这个主题生成一个梗图，返回 JSON 格式的 template、topText 和 bottomText。`

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.9,
      max_tokens: 500,
      response_format: { type: 'json_object' },
    }),
  })

  if (!response.ok) {
    const errorData = await response.text()
    throw new Error(`API 请求失败 (${response.status}): ${errorData}`)
  }

  const data = await response.json()
  const content = data.choices?.[0]?.message?.content

  if (!content) {
    throw new Error('API 返回数据异常，请重试')
  }

  try {
    const parsed = JSON.parse(content)
    return {
      template: parsed.template || '熊猫头',
      topText: parsed.topText || '',
      bottomText: parsed.bottomText || '',
    }
  } catch {
    throw new Error('API 返回格式异常，请重试')
  }
}
