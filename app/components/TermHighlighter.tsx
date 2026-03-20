'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { X } from 'lucide-react';
import { TERMS_DICTIONARY, TermDefinition } from '@/app/data/terms';

interface TermHighlighterProps {
  text: string | string[];
  className?: string;
  showPopover?: boolean;
}

export default function TermHighlighter({ text, className = '', showPopover = true }: TermHighlighterProps) {
  const [activeTerm, setActiveTerm] = useState<TermDefinition | null>(null);
  const [popoverPosition, setPopoverPosition] = useState<{ top: number; left: number } | null>(null);
  
  // 构建别名到术语的映射（不区分大小写）
  const termMap = useMemo(() => {
    const map = new Map<string, TermDefinition>();
    TERMS_DICTIONARY.forEach(term => {
      term.aliases.forEach(alias => {
        const lowerAlias = alias.toLowerCase();
        // 如果同一个别名对应多个术语，取第一个
        if (!map.has(lowerAlias)) {
          map.set(lowerAlias, term);
        }
      });
    });
    return map;
  }, []);

  // 获取所有别名（用于正则表达式）
  const allAliases = useMemo(() => {
    const aliases: string[] = [];
    TERMS_DICTIONARY.forEach(term => {
      term.aliases.forEach(alias => {
        aliases.push(alias);
      });
    });
    // 按长度降序排列，优先匹配更长的别名
    return aliases.sort((a, b) => b.length - a.length);
  }, []);

  // 处理单个文本字符串
  const renderText = useMemo(() => {
    if (Array.isArray(text)) {
      // 如果是数组，递归处理每个元素
      return text.map((item, idx) => (
        <TermHighlighter key={idx} text={item} showPopover={showPopover} />
      ));
    }

    const str = text as string;
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    
    // 创建正则表达式，匹配所有别名
    const pattern = allAliases.map(alias => 
      alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    ).join('|');
    const regex = new RegExp(`(${pattern})`, 'gi');
    
    let match;
    while ((match = regex.exec(str)) !== null) {
      const matchedText = match[0];
      const matchedLower = matchedText.toLowerCase();
      const term = termMap.get(matchedLower);
      
      // 添加匹配前的普通文本
      if (match.index > lastIndex) {
        parts.push(<span key={`text-${lastIndex}`}>{str.slice(lastIndex, match.index)}</span>);
      }
      
      // 添加高亮的术语
      if (term && showPopover) {
        parts.push(
          <TermHighlight
            key={`term-${match.index}`}
            term={term}
            text={matchedText}
            onClick={(term, rect) => {
              setActiveTerm(term);
              setPopoverPosition({
                top: rect.top + rect.height + 8,
                left: rect.left,
              });
            }}
          />
        );
      } else {
        // 如果没有找到术语或不需要弹层，普通显示
        parts.push(<span key={`term-${match.index}`}>{matchedText}</span>);
      }
      
      lastIndex = match.index + matchedText.length;
    }
    
    // 添加剩余文本
    if (lastIndex < str.length) {
      parts.push(<span key={`text-${lastIndex}`}>{str.slice(lastIndex)}</span>);
    }
    
    return parts;
  }, [text, termMap, allAliases, showPopover]);

  // 关闭弹层
  const closePopover = () => {
    setActiveTerm(null);
    setPopoverPosition(null);
  };

  // 点击外部关闭弹层
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (activeTerm && !(event.target as Element).closest('.term-popover, .term-highlight')) {
        closePopover();
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [activeTerm]);

  // 处理标签数组的特殊情况
  if (Array.isArray(text) && text.length > 0 && typeof text[0] === 'string' && text[0].length <= 20) {
    const tags = text as string[];
    return (
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, idx) => {
          const lowerTag = tag.toLowerCase();
          const term = termMap.get(lowerTag);
          
          if (term && showPopover) {
            return (
              <TermHighlight
                key={`tag-${idx}`}
                term={term}
                text={tag}
                className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 text-sm rounded-lg"
                onClick={(term, rect) => {
                  setActiveTerm(term);
                  setPopoverPosition({
                    top: rect.top + rect.height + 8,
                    left: rect.left,
                  });
                }}
              />
            );
          }
          
          return (
            <span
              key={`tag-${idx}`}
              className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 text-sm rounded-lg"
            >
              {tag}
            </span>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {renderText}
      
      {activeTerm && popoverPosition && (
        <div
          className="term-popover fixed z-50 bg-white border border-gray-300 rounded-xl shadow-lg p-4 max-w-xs"
          style={{
            top: popoverPosition.top,
            left: Math.min(popoverPosition.left, window.innerWidth - 320),
          }}
        >
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="font-bold text-gray-900 text-lg">{activeTerm.term_cn}</h4>
              <p className="text-sm text-gray-600">{activeTerm.key}</p>
            </div>
            <button
              onClick={closePopover}
              className="p-1 hover:bg-gray-100 rounded"
              aria-label="关闭"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>
          
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-1">定义</p>
              <p className="text-gray-700 text-sm leading-relaxed">{activeTerm.definition}</p>
            </div>
            
            <div>
              <p className="text-sm font-medium text-gray-700 mb-1">相关性</p>
              <p className="text-gray-700 text-sm leading-relaxed">{activeTerm.relevance}</p>
            </div>
          </div>
          
          <div className="mt-3 pt-3 border-t border-gray-200">
            <p className="text-xs text-gray-500">点击外部关闭解释</p>
          </div>
        </div>
      )}
    </div>
  );
}

interface TermHighlightProps {
  term: TermDefinition;
  text: string;
  className?: string;
  onClick: (term: TermDefinition, rect: DOMRect) => void;
}

const TermHighlight = React.forwardRef<HTMLSpanElement, TermHighlightProps>(
  ({ term, text, className = '', onClick }, ref) => {
    const handleClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      const rect = e.currentTarget.getBoundingClientRect();
      onClick(term, rect);
    };

    return (
      <span
        ref={ref}
        className={`term-highlight inline-block px-1 mx-0.5 rounded bg-blue-50 border border-blue-200 text-blue-800 cursor-pointer hover:bg-blue-100 transition-colors ${className}`}
        onClick={handleClick}
        title={`点击查看"${term.term_cn}"的解释`}
        data-term-id={term.id}
      >
        {text}
      </span>
    );
  }
);

TermHighlight.displayName = 'TermHighlight';