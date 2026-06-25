import React, { useState } from 'react';
import { motion } from 'framer-motion';

const nodes = [
  { x: 90, y: 160, label: 'Lead Intake', flow: 0.02 },
  { x: 250, y: 88, label: 'AI Agent', flow: 0.23 },
  { x: 430, y: 146, label: 'Workflow Logic', flow: 0.48 },
  { x: 610, y: 84, label: 'Custom Platform', flow: 0.72 },
  { x: 780, y: 168, label: 'Decision Layer', flow: 0.94 },
  { x: 300, y: 286, label: 'Automation' },
  { x: 560, y: 300, label: 'Reporting' }
];

const cards = [
  ['24/7', 'AI Operations'],
  ['10X', 'Faster Execution'],
  ['100%', 'Custom Systems']
];

export default function HeroVisual() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    setMouse({ x, y });
  };

  return (
    <motion.div
      className="hero-visual aigenix-network-visual"
      aria-label="AI automation workflow visualization"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouse({ x: 0, y: 0 })}
      initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="aigenix-network-panel"
        animate={{ x: mouse.x * 10, y: mouse.y * 8 }}
        transition={{ type: 'spring', stiffness: 80, damping: 24 }}
      >
        <div className="network-particles" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, index) => (
            <motion.span
              key={index}
              style={{
                left: `${8 + ((index * 17) % 84)}%`,
                top: `${16 + ((index * 23) % 66)}%`
              }}
              animate={{ y: [-8, 10, -8], opacity: [0.2, 0.7, 0.2] }}
              transition={{ duration: 4 + (index % 5), delay: index * 0.12, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>

        <div className="mobile-ai-core" aria-hidden="true">
          <span className="mobile-ai-orbit" />
          <strong>AI Core</strong>
          <em><i />AI System Online</em>
        </div>

        <svg className="aigenix-network-svg" viewBox="0 0 880 390" role="img" aria-label="Connected automation nodes">
          <defs>
            <linearGradient id="aigenixFlow" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#3150F5" stopOpacity="0.15" />
              <stop offset="48%" stopColor="#3150F5" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#9D7CFF" stopOpacity="0.22" />
            </linearGradient>
            <filter id="softNodeGlow">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="dataPacketGlow">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <motion.path
            id="primaryWorkflowPath"
            className="workflow-line"
            d="M90 160 C170 80, 195 78, 250 88 C334 102, 350 158, 430 146 C514 132, 532 74, 610 84 C700 94, 722 160, 780 168"
            fill="none"
            stroke="url(#aigenixFlow)"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, delay: 0.45, ease: 'easeInOut' }}
          />
          <circle className="data-packet" r="6" filter="url(#dataPacketGlow)">
            <animateMotion dur="9s" repeatCount="indefinite" rotate="auto">
              <mpath href="#primaryWorkflowPath" />
            </animateMotion>
          </circle>
          <motion.path
            d="M250 88 C230 190, 250 260, 300 286 C390 330, 468 330, 560 300 C640 274, 714 230, 780 168"
            fill="none"
            stroke="rgba(49,80,245,0.28)"
            strokeWidth="1.5"
            strokeDasharray="8 12"
            strokeLinecap="round"
            animate={{ strokeDashoffset: [0, -80] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M90 160 C146 248, 210 306, 300 286 M430 146 C452 220, 490 274, 560 300 M610 84 C598 170, 590 238, 560 300"
            fill="none"
            stroke="rgba(23,24,29,0.16)"
            strokeWidth="1"
            strokeDasharray="5 10"
            animate={{ strokeDashoffset: [0, 60] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          />

          {nodes.map((node, index) => (
            <motion.g
              className="workflow-node"
              data-cursor="workflow"
              key={node.label}
              initial={{ opacity: 0, scale: 0.72 }}
              animate={node.flow ? { opacity: 1, scale: [1, 1, 1.065, 1, 1] } : { opacity: 1, scale: 1 }}
              transition={node.flow ? {
                opacity: { duration: 0.55, delay: 0.55 + index * 0.07, ease: 'easeOut' },
                scale: {
                  duration: 9,
                  times: [0, Math.max(node.flow - 0.035, 0), node.flow, Math.min(node.flow + 0.045, 1), 1],
                  repeat: Infinity,
                  ease: 'easeInOut'
                }
              } : { duration: 0.55, delay: 0.55 + index * 0.07, ease: 'easeOut' }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            >
              {node.flow ? (
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="18"
                  fill="rgba(49,80,245,0.24)"
                  filter="url(#softNodeGlow)"
                  animate={{ r: [18, 18, 35, 18, 18], opacity: [0.08, 0.08, 0.62, 0.08, 0.08] }}
                  transition={{
                    duration: 9,
                    times: [0, Math.max(node.flow - 0.035, 0), node.flow, Math.min(node.flow + 0.045, 1), 1],
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                />
              ) : null}
              <motion.circle
                cx={node.x}
                cy={node.y}
                r="25"
                fill="rgba(49,80,245,0.09)"
                filter="url(#softNodeGlow)"
                animate={{ r: [23, 31, 23], opacity: [0.45, 0.8, 0.45] }}
                transition={{ duration: 4.4, delay: index * 0.18, repeat: Infinity, ease: 'easeInOut' }}
              />
              <circle cx={node.x} cy={node.y} r="7" fill="#3150F5" />
              <circle cx={node.x} cy={node.y} r="13" fill="none" stroke="rgba(49,80,245,0.55)" />
              <text x={node.x} y={node.y + 48} textAnchor="middle">{node.label}</text>
            </motion.g>
          ))}
        </svg>

        <div className="aigenix-kpi-row">
          {cards.map(([value, label], index) => (
            <motion.article
              key={label}
              className="aigenix-kpi-card"
              animate={{ y: [0, index % 2 ? -8 : 8, 0] }}
              transition={{ duration: 5.2 + index, repeat: Infinity, ease: 'easeInOut' }}
            >
              <strong>{value}</strong>
              <span>{label}</span>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
