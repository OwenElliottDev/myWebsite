import React from 'react';
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import vscDarkPlus from 'react-syntax-highlighter/dist/esm/styles/prism/vsc-dark-plus';
import bash from 'react-syntax-highlighter/dist/esm/languages/prism/bash';
import docker from 'react-syntax-highlighter/dist/esm/languages/prism/docker';
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript';
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json';
import python from 'react-syntax-highlighter/dist/esm/languages/prism/python';
import rust from 'react-syntax-highlighter/dist/esm/languages/prism/rust';
import toml from 'react-syntax-highlighter/dist/esm/languages/prism/toml';
import typescript from 'react-syntax-highlighter/dist/esm/languages/prism/typescript';
import yaml from 'react-syntax-highlighter/dist/esm/languages/prism/yaml';

// register any new article languages here
const languages = {
  bash,
  docker,
  dockerfile: docker,
  javascript,
  json,
  python,
  rust,
  toml,
  typescript,
  yaml,
};
for (const [name, grammar] of Object.entries(languages)) {
  SyntaxHighlighter.registerLanguage(name, grammar);
}
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface TextProps {
  children: string;
}

export const ArticleBlock = ({ children }: TextProps) => {
  return (
    <div className="article-markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ className, children: codeChildren, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            if (match) {
              return (
                <div className="article-code-block">
                  <SyntaxHighlighter language={match[1]} style={vscDarkPlus}>
                    {String(codeChildren).replace(/\n$/, '')}
                  </SyntaxHighlighter>
                </div>
              );
            }
            return (
              <code className={className} {...props}>
                {codeChildren}
              </code>
            );
          },
          pre({ children: preChildren }) {
            return <>{preChildren}</>;
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
};

interface HeroImageProps {
  imageURL: string;
}

export const HeroImage = ({ imageURL }: HeroImageProps) => {
  return <img className="article-image-header" src={imageURL} alt="Article Header Image" />;
};
