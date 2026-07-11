import React, { useState, useRef, useCallback } from 'react'
import { generateMemeContent } from './services/deepseek.js'
import { drawMeme } from './services/memeRenderer.js'
import { memeTemplates } from './data/templates.js'

export default function App() {
  const [theme, setTheme] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null) // { template, topText, bottomText }
  const [copied, setCopied] = useState(false)
  const canvasRef = useRef(null)

  const handleGenerate = useCallback(async () => {
    const trimmed = theme.trim()
    if (!trimmed) {
      setError('请输入一个脑洞主题～')
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const data = await generateMemeContent(trimmed)
      setResult(data)

      // 等待 DOM 更新后绘制 Canvas
      setTimeout(() => {
        if (canvasRef.current) {
          drawMeme(canvasRef.current, data.template, data.topText, data.bottomText)
        }
      }, 50)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [theme])

  const handleRegenerate = () => {
    handleGenerate()
  }

  const handleDownload = () => {
    if (canvasRef.current) {
      const link = document.createElement('a')
      link.download = `meme-${Date.now()}.png`
      link.href = canvasRef.current.toDataURL('image/png')
      link.click()
    }
  }

  const handleCopyImage = async () => {
    if (canvasRef.current) {
      try {
        const blob = await new Promise((resolve) =>
          canvasRef.current.toBlob(resolve, 'image/png')
        )
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob }),
        ])
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch {
        // 如果复制失败，fallback 到下载
        handleDownload()
      }
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !loading) {
      handleGenerate()
    }
  }

  return (
    <div className="app">
      {/* 背景装饰 */}
      <div className="bg-decorations">
        <div className="bg-circle bg-circle-1" />
        <div className="bg-circle bg-circle-2" />
        <div className="bg-circle bg-circle-3" />
      </div>

      {/* 主容器 */}
      <main className="container">
        {/* 标题 */}
        <header className="header">
          <h1 className="title">
            <span className="title-emoji">🤖</span>
            AI 梗图生成器
          </h1>
          <p className="subtitle">
            输入你的脑洞主题，AI 帮你生成专属梗图
          </p>
        </header>

        {/* 输入区域 */}
        <section className="input-section glass">
          <div className="input-wrapper">
            <input
              type="text"
              className="theme-input"
              placeholder="输入脑洞主题，比如：产品经理改需求..."
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              maxLength={50}
            />
            <button
              className={`btn btn-generate ${loading ? 'loading' : ''}`}
              onClick={handleGenerate}
              disabled={loading || !theme.trim()}
            >
              {loading ? (
                <>
                  <span className="spinner" />
                  生成中...
                </>
              ) : (
                <>
                  <span>✨</span>
                  生成梗图
                </>
              )}
            </button>
          </div>

          {/* 快速灵感 */}
          <div className="quick-ideas">
            <span className="quick-label">💡 试试这些：</span>
            {['产品经理改需求', '周日晚上赶作业', '周一早上闹钟响了', '老板说今天不加班'].map((idea) => (
              <button
                key={idea}
                className="idea-chip"
                onClick={() => setTheme(idea)}
                disabled={loading}
              >
                {idea}
              </button>
            ))}
          </div>
        </section>

        {/* 错误提示 */}
        {error && (
          <div className="error-message glass">
            <span className="error-icon">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* 结果展示 */}
        {result && (
          <section className="result-section glass">
            <div className="result-header">
              <h2 className="result-title">
                🎉 你的梗图已生成
              </h2>
              <div className="template-badge">
                {result.template}
              </div>
            </div>

            {/* Canvas */}
            <div className="canvas-wrapper">
              <canvas
                ref={canvasRef}
                width={500}
                height={500}
                className="meme-canvas"
              />
            </div>

            {/* 文字展示 */}
            <div className="text-display">
              <div className="text-item">
                <span className="text-label">📝 上方文字</span>
                <p className="text-content">{result.topText || '（无）'}</p>
              </div>
              <div className="text-item">
                <span className="text-label">💬 下方文字</span>
                <p className="text-content">{result.bottomText || '（无）'}</p>
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="action-buttons">
              <button className="btn btn-secondary" onClick={handleRegenerate}>
                🔄 再生成一次
              </button>
              <button className="btn btn-secondary" onClick={handleDownload}>
                💾 下载图片
              </button>
              <button className="btn btn-secondary" onClick={handleCopyImage}>
                {copied ? '✅ 已复制' : '📋 复制图片'}
              </button>
            </div>
          </section>
        )}

        {/* 模板预览 */}
        <section className="templates-section">
          <h2 className="section-title">
            🎭 可用梗图模板
          </h2>
          <div className="templates-grid">
            {memeTemplates.map((t) => (
              <div
                key={t.id}
                className="template-card glass"
                style={{
                  '--card-bg-start': t.bgColor,
                  '--card-bg-end': t.bgColorEnd,
                }}
              >
                <span className="template-emoji">{t.emoji}</span>
                <span className="template-name">{t.name}</span>
                <span className="template-desc">{t.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 页脚 */}
        <footer className="footer">
          <p>Powered by DeepSeek AI + React 🚀</p>
          <p className="footer-hint">
            使用前请在项目根目录创建 <code>.env</code> 文件并配置 
            <code>VITE_DEEPSEEK_API_KEY</code>
          </p>
        </footer>
      </main>
    </div>
  )
}
