import { useState } from 'react'
import { FaCopy, FaCheck } from 'react-icons/fa'
import { HiLightBulb } from 'react-icons/hi'
import { useLanguage } from '../contexts/LanguageContext'
import './CodeExample.css'

function CodeExample({ code, explanation, language = 'jsx', liveResult }) {
  const [copied, setCopied] = useState(false)
  const { t } = useLanguage()

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Syntax highlighting for common keywords
  const highlightCode = (code) => {
    // Use placeholders to protect sections from double-highlighting
    const placeholders = []
    let placeholderIndex = 0
    
    // Step 1: Protect comments
    let processed = code.replace(/(\/\/.*$)/gm, (match) => {
      const placeholder = `__PL${placeholderIndex}__`
      placeholders.push({ placeholder, content: match, type: 'comment' })
      placeholderIndex++
      return placeholder
    })
    
    processed = processed.replace(/(\/\*[\s\S]*?\*\/)/g, (match) => {
      const placeholder = `__PL${placeholderIndex}__`
      placeholders.push({ placeholder, content: match, type: 'comment' })
      placeholderIndex++
      return placeholder
    })
    
    // Step 2: Protect strings
    processed = processed.replace(/(['"`])((?:\\.|(?!\1)[^\\])*?)(\1)/g, (match) => {
      const placeholder = `__PL${placeholderIndex}__`
      placeholders.push({ placeholder, content: match, type: 'string' })
      placeholderIndex++
      return placeholder
    })
    
    // Step 3: Escape HTML
    let highlighted = processed
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
    
    // Step 4: Highlight HTML/JSX tags (match entire tags including all attributes)
    // This prevents keywords from matching inside HTML attributes
    const htmlTagRegex = /(&lt;[a-zA-Z][a-zA-Z0-9]*(?:\s[^&]*?)?\/?&gt;)/g
    highlighted = highlighted.replace(htmlTagRegex, (match) => {
      return `<span class="jsx-tag">${match}</span>`
    })
    
    // Match closing tags
    highlighted = highlighted.replace(/(&lt;\/[a-zA-Z][a-zA-Z0-9]*&gt;)/g, '<span class="jsx-tag">$1</span>')
    
    // Step 5: Highlight keywords (only outside HTML tags)
    const keywords = [
      'function', 'const', 'let', 'var', 'return', 'if', 'else', 'for', 'while',
      'import', 'export', 'default', 'from', 'extends', 'this', 'super',
      'async', 'await', 'try', 'catch', 'finally', 'throw', 'new', 'typeof',
      'true', 'false', 'null', 'undefined', 'useState', 'useEffect', 'useRef',
      'useMemo', 'useCallback', 'useContext', 'useReducer', 'React', 'Component',
      'props', 'state', 'setState', 'map', 'filter', 'reduce', 'find', 'includes',
      'require', 'module', 'mongoose', 'Schema', 'model', 'app', 'get', 'post',
      'put', 'delete', 'req', 'res', 'next'
    ]
    
    // Highlight "class" keyword only in JavaScript context (class MyClass, not class="")
    highlighted = highlighted.replace(/\b(class)\s+[A-Za-z_$]/g, '<span class="keyword">$1</span>')
    
    // Highlight other keywords - avoid matching inside jsx-tag spans
    keywords.forEach(keyword => {
      // Split by jsx-tag spans, highlight keywords in non-tag sections
      const parts = highlighted.split(/(<span class="jsx-tag">.*?<\/span>)/g)
      highlighted = parts.map((part, index) => {
        // Don't highlight inside jsx-tag spans (odd indices after split)
        if (part.includes('jsx-tag')) {
          return part
        }
        // Highlight keywords in other parts
        const regex = new RegExp(`\\b(${keyword})\\b`, 'g')
        return part.replace(regex, '<span class="keyword">$1</span>')
      }).join('')
    })
    
    // Step 6: Highlight numbers (avoid inside HTML tags)
    const numberParts = highlighted.split(/(<span class="jsx-tag">.*?<\/span>)/g)
    highlighted = numberParts.map((part) => {
      if (part.includes('jsx-tag')) {
        return part
      }
      return part.replace(/\b(\d+)\b/g, '<span class="number">$1</span>')
    }).join('')
    
    // Step 7: Restore protected comments and strings
    // Restore in reverse order to avoid conflicts
    for (let i = placeholders.length - 1; i >= 0; i--) {
      const { placeholder, content, type } = placeholders[i]
      const escaped = content
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
      
      const className = type === 'comment' ? 'comment' : 'string'
      // Use a more specific replacement to avoid partial matches
      const regex = new RegExp(placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')
      highlighted = highlighted.replace(regex, `<span class="${className}">${escaped}</span>`)
    }
    
    // Final check: remove any remaining placeholders (shouldn't happen, but safety check)
    highlighted = highlighted.replace(/__PL\d+__/g, '')
    
    return highlighted
  }

  return (
    <div className="code-example">
      <div className="code-header">
        <span className="code-language">{language.toUpperCase()}</span>
        <button onClick={copyToClipboard} className="copy-button">
          {copied ? (
            <>
              <FaCheck className="copy-icon" />
              <span>{t.chapter.copied || 'Copied!'}</span>
            </>
          ) : (
            <>
              <FaCopy className="copy-icon" />
              <span>{t.chapter.copy || 'Copy'}</span>
            </>
          )}
        </button>
      </div>
      <pre className="code-block">
        <code dangerouslySetInnerHTML={{ __html: highlightCode(code) }} />
      </pre>
      {explanation && (
        <div className="code-explanation">
          <HiLightBulb className="explanation-icon" />
          <strong>{t.chapter.explanation}:</strong> {explanation}
        </div>
      )}
      {liveResult && (
        <div className="live-result">
          <div className="live-result-header">
            <span className="live-result-label">{t.chapter.liveResult || 'Résultat:'}</span>
          </div>
          <div className="live-result-content">
            {liveResult}
          </div>
        </div>
      )}
    </div>
  )
}

export default CodeExample
