"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import type { DragPosition } from "@/types";

interface UseDraggableOptions {
  initialPosition: DragPosition;
  elementSize?: { width: number; height: number };
  snapToEdge?: boolean;
  snapMargin?: number;
  onPositionChange?: (pos: DragPosition) => void;
}

export function useDraggable({
  initialPosition,
  elementSize = { width: 48, height: 48 },
  snapToEdge = false,
  snapMargin = 12,
  onPositionChange,
}: UseDraggableOptions) {
  const [position, setPosition] = useState<DragPosition>(initialPosition);
  const posRef = useRef<DragPosition>(initialPosition);
  const isDraggingRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const offsetRef = useRef({ x: 0, y: 0 });
  const startPosRef = useRef({ x: 0, y: 0 });
  const onPositionChangeRef = useRef(onPositionChange);
  onPositionChangeRef.current = onPositionChange;

  const updatePosition = useCallback((pos: DragPosition) => {
    posRef.current = pos;
    setPosition(pos);
    onPositionChangeRef.current?.(pos);
  }, []);

  // window 上监听 mousemove / mouseup，避免快速拖动时丢失事件
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      e.preventDefault();

      const dx = e.clientX - startPosRef.current.x;
      const dy = e.clientY - startPosRef.current.y;
      if (Math.abs(dx) + Math.abs(dy) > 5) {
        hasDraggedRef.current = true;
      }

      const newX = Math.max(
        0,
        Math.min(e.clientX - offsetRef.current.x, window.innerWidth - elementSize.width)
      );
      const newY = Math.max(
        0,
        Math.min(e.clientY - offsetRef.current.y, window.innerHeight - elementSize.height)
      );
      updatePosition({ x: newX, y: newY });
    };

    const handleMouseUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;

      if (snapToEdge && hasDraggedRef.current) {
        const cur = posRef.current;
        const centerX = cur.x + elementSize.width / 2;
        const snapX =
          centerX < window.innerWidth / 2
            ? snapMargin
            : window.innerWidth - elementSize.width - snapMargin;
        updatePosition({ x: snapX, y: cur.y });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [elementSize, snapToEdge, snapMargin, updatePosition]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    startPosRef.current = { x: e.clientX, y: e.clientY };
    offsetRef.current = {
      x: e.clientX - posRef.current.x,
      y: e.clientY - posRef.current.y,
    };
  }, []);

  // 窗口 resize 时保持在视口内
  useEffect(() => {
    const handleResize = () => {
      setPosition((prev) => {
        const clamped = {
          x: Math.min(prev.x, window.innerWidth - elementSize.width),
          y: Math.min(prev.y, window.innerHeight - elementSize.height),
        };
        posRef.current = clamped;
        return clamped;
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [elementSize]);

  return {
    position,
    setPosition: updatePosition,
    isDragged: hasDraggedRef,
    handlers: {
      onMouseDown: handleMouseDown,
    },
  };
}
