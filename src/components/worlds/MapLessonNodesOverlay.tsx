/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ResolvedMapLessonNode } from '../../services/mapLessonResolver';

interface MapLessonNodesOverlayProps {
  nodes: ResolvedMapLessonNode[];
  selectedLessonId: string | null;
  reducedMotion: boolean;
  onSelectNode: (node: ResolvedMapLessonNode) => void;
}

/**
 * Renders the 24 real curriculum lesson nodes as tactile 3D clay stepping platforms
 * along the adventure map pathway using strictly the 6 official VIBEX colours:
 * Dusty Red #F4607B | Dreamcicle #F99E85 | Dandelion #F6D781
 * Spring Green #78C681 | Blue Lagoon #5A9AD6 | Plum Purple #594EAD
 */
export const MapLessonNodesOverlay: React.FC<MapLessonNodesOverlayProps> = ({
  nodes,
  selectedLessonId,
  reducedMotion,
  onSelectNode,
}) => {
  return (
    <g aria-label="Curriculum Lesson Nodes">
      {/* Subtle stepping trail linking the 24 nodes */}
      {nodes.slice(0, -1).map((node, idx) => {
        const next = nodes[idx + 1];
        const isUnlockedLink = node.status === 'completed';
        return (
          <line
            key={`link-${node.lesson.id}`}
            x1={node.x}
            y1={node.y}
            x2={next.x}
            y2={next.y}
            stroke={isUnlockedLink ? '#F6D781' : '#FFFBF7'}
            strokeWidth={isUnlockedLink ? 6 : 4}
            strokeDasharray="6 10"
            strokeLinecap="round"
            opacity={isUnlockedLink ? 0.92 : 0.45}
          />
        );
      })}

      {/* 24 Interactive 3D Clay Lesson Platforms */}
      {nodes.map((node) => {
        const isLocked = node.status === 'locked';
        const isCompleted = node.status === 'completed';
        const isInProgress = node.status === 'in_progress';
        const isAvailable = node.status === 'unlocked';
        const isSelected = selectedLessonId === node.lesson.id;
        const radius = node.isBoss ? 29 : 23;

        // Official 6-colour palette state styling
        const fillMain = isLocked
          ? '#DFDBEE'
          : isCompleted
          ? '#78C681' // Spring Green
          : isInProgress
          ? '#F99E85' // Dreamcicle
          : node.isBoss
          ? '#594EAD' // Plum Purple boss milestone
          : '#F4607B'; // Dusty Red available node

        const fillBevel = isLocked
          ? '#B8B2CF'
          : isCompleted
          ? '#56A460'
          : isInProgress
          ? '#D9785D'
          : node.isBoss
          ? '#3F3589'
          : '#C83E59';

        const textFill = isLocked ? '#6E688A' : '#FFFFFF';

        return (
          <g
            key={node.lesson.id}
            transform={`translate(${node.x}, ${node.y})`}
            onClick={(e) => {
              e.stopPropagation();
              onSelectNode(node);
            }}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`Lesson ${node.lessonNumber}: ${node.lesson.title} (${node.status})`}
            data-lesson-id={node.lesson.id}
            data-lesson-status={node.status}
          >
            {/* Active / In-Progress Pulsing Halo */}
            {(isAvailable || isInProgress || isSelected) && (
              <circle
                cx="0"
                cy="0"
                r={radius + 12}
                fill={isInProgress ? '#F99E85' : '#F6D781'}
                opacity={isSelected ? 0.55 : 0.36}
                className={reducedMotion ? '' : 'anim-glow'}
              />
            )}

            {/* 3D Clay Drop Shadow + Bottom Bevel */}
            <ellipse cx="0" cy={radius * 0.65} rx={radius * 0.98} ry={radius * 0.58} fill="#2D2654" opacity="0.22" />
            <circle cx="0" cy="6" r={radius} fill={fillBevel} />

            {/* Top Sculpted Clay Face */}
            <circle
              cx="0"
              cy="0"
              r={radius}
              fill={fillMain}
              stroke={isSelected ? '#F6D781' : '#FFFBF7'}
              strokeWidth={isSelected ? 4 : 3}
            />

            {/* Soft Glossy Clay Highlight */}
            <ellipse
              cx={-radius * 0.24}
              cy={-radius * 0.38}
              rx={radius * 0.42}
              ry={radius * 0.2}
              fill="#FFFFFF"
              opacity={isLocked ? 0.25 : 0.38}
            />

            {/* Boss Milestone Crown (strictly only for existing curriculum boss lessons) */}
            {node.isBoss && (
              <g transform={`translate(0, ${-radius - 13})`}>
                <path
                  d="M-12,6 L-9,-5 L-3,1 L0,-7 L3,1 L9,-5 L12,6 Z"
                  fill={isLocked ? '#B8B2CF' : '#F6D781'}
                  stroke="#594EAD"
                  strokeWidth="1.5"
                />
              </g>
            )}

            {/* Earned Stars above Completed Nodes (strictly actual earned stars) */}
            {isCompleted && node.stars > 0 && (
              <g transform={`translate(0, ${-radius - (node.isBoss ? 25 : 14)})`}>
                {[0, 1, 2].map((starIdx) => {
                  const earned = starIdx < node.stars;
                  const sx = (starIdx - 1) * 16;
                  const sy = starIdx === 1 ? -4 : 0;
                  return (
                    <text
                      key={`st-${starIdx}`}
                      x={sx}
                      y={sy}
                      textAnchor="middle"
                      fontSize="15"
                      fill={earned ? '#F6D781' : '#DFDBEE'}
                      stroke="#594EAD"
                      strokeWidth="0.6"
                    >
                      ★
                    </text>
                  );
                })}
              </g>
            )}

            {/* Node Label: Lock Glyph OR Lesson Number */}
            {isLocked ? (
              <g transform="translate(0, 1)">
                <rect x="-7" y="-2" width="14" height="11" rx="3" fill="#736D94" />
                <path
                  d="M-4,-2 L-4,-6 A4,4 0 0,1 4,-6 L4,-2"
                  fill="none"
                  stroke="#736D94"
                  strokeWidth="2.4"
                />
              </g>
            ) : (
              <text
                x="0"
                y="6"
                textAnchor="middle"
                fontSize={node.isBoss ? '17' : '15'}
                fontWeight="900"
                fill={textFill}
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {node.lessonNumber}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
};
