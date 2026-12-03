import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';

export const MobileFlipBook = forwardRef(function MobileFlipBook(
  { pageIndex, totalPages, renderPage, onCommitPage, onFlipSound },
  ref
) {
  const shellRef = useRef(null);
  const [dragState, setDragState] = useState(null);
  const dragStateRef = useRef(null);

  const updateDragState = useCallback((next) => {
    dragStateRef.current = next;
    setDragState(next);
  }, []);

  const gestureRef = useRef({
    active: false,
    lockedAxis: null,
    startX: 0,
    startY: 0,
    startTime: 0,
    lastX: 0,
    ignoreSwipe: false,
    isMouse: false,
  });

  const snapTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
    };
  }, []);

  const triggerSnap = useCallback(
    (dir, targetAngle, commitTarget) => {
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);

      if (commitTarget !== null) {
        onFlipSound(pageIndex, commitTarget);
      }

      updateDragState({
        dir,
        angle: targetAngle,
        snapping: true,
        targetPage: commitTarget,
      });

      snapTimerRef.current = window.setTimeout(() => {
        if (commitTarget !== null) {
          onCommitPage(commitTarget);
        }
        updateDragState(null);
      }, 330);
    },
    [onCommitPage, onFlipSound, pageIndex, updateDragState]
  );

  const flipTo = useCallback(
    (target) => {
      if (dragStateRef.current?.snapping) return;
      const clamped = Math.max(0, Math.min(totalPages - 1, target));
      if (clamped === pageIndex) return;
      const dir = clamped > pageIndex ? 'next' : 'prev';

      if (dir === 'next') {
        updateDragState({
          dir: 'next',
          angle: 0,
          snapping: false,
          targetPage: clamped,
        });
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            triggerSnap('next', -172, clamped);
          });
        });
      } else {
        updateDragState({
          dir: 'prev',
          angle: -172,
          snapping: false,
          targetPage: clamped,
        });
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            triggerSnap('prev', 0, clamped);
          });
        });
      }
    },
    [pageIndex, totalPages, triggerSnap, updateDragState]
  );

  useImperativeHandle(ref, () => ({ flipTo }), [flipTo]);

  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;

    const startGesture = (clientX, clientY, targetEl, isMouse) => {
      if (dragStateRef.current?.snapping) return;
      if (targetEl?.closest?.('.blow-hold-btn, input, textarea, select')) {
        gestureRef.current.ignoreSwipe = true;
        return;
      }
      gestureRef.current = {
        active: true,
        lockedAxis: null,
        startX: clientX,
        startY: clientY,
        startTime: performance.now(),
        lastX: clientX,
        ignoreSwipe: false,
        isMouse,
      };
    };

    const moveGesture = (clientX, clientY, preventDefaultFn) => {
      const g = gestureRef.current;
      if (!g.active || g.ignoreSwipe) return;

      const dx = clientX - g.startX;
      const dy = clientY - g.startY;
      g.lastX = clientX;

      if (!g.lockedAxis) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        if (Math.abs(dx) > Math.abs(dy) * 1.1) {
          g.lockedAxis = 'x';
        } else {
          g.lockedAxis = 'y';
          g.active = false;
          return;
        }
      }

      const width = el.clientWidth || 340;
      const ratio = Math.min(1, Math.abs(dx) / (width * 0.75));

      if (dx < 0 && pageIndex < totalPages - 1) {
        preventDefaultFn?.();
        updateDragState({
          dir: 'next',
          angle: -ratio * 165,
          snapping: false,
          targetPage: pageIndex + 1,
        });
      } else if (dx > 0 && pageIndex > 0) {
        preventDefaultFn?.();
        updateDragState({
          dir: 'prev',
          angle: -(1 - ratio) * 165,
          snapping: false,
          targetPage: pageIndex - 1,
        });
      }
    };

    const endGesture = () => {
      const g = gestureRef.current;
      if (!g.active || g.ignoreSwipe) {
        g.active = false;
        return;
      }
      g.active = false;

      const currentDrag = dragStateRef.current;
      if (!currentDrag || g.lockedAxis !== 'x') {
        updateDragState(null);
        return;
      }

      const width = el.clientWidth || 340;
      const dx = g.lastX - g.startX;
      const dt = Math.max(16, performance.now() - g.startTime);
      const velocity = dx / dt;

      if (currentDrag.dir === 'next') {
        const shouldCommit = dx < -width * 0.2 || velocity < -0.32;
        triggerSnap(
          'next',
          shouldCommit ? -172 : 0,
          shouldCommit ? pageIndex + 1 : null
        );
      } else {
        const shouldCommit = dx > width * 0.2 || velocity > 0.32;
        triggerSnap(
          'prev',
          shouldCommit ? 0 : -172,
          shouldCommit ? pageIndex - 1 : null
        );
      }
    };

    const onTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      startGesture(
        e.touches[0].clientX,
        e.touches[0].clientY,
        e.target,
        false
      );
    };

    const onTouchMove = (e) => {
      if (e.touches.length !== 1) return;
      moveGesture(e.touches[0].clientX, e.touches[0].clientY, () =>
        e.preventDefault()
      );
    };

    const onTouchEnd = () => endGesture();

    const onMouseDown = (e) => {
      if (e.button !== 0) return;
      if (e.target?.closest?.('button, [role="button"]')) return;
      startGesture(e.clientX, e.clientY, e.target, true);
    };

    const onMouseMove = (e) => {
      if (!gestureRef.current.isMouse || !gestureRef.current.active) return;
      moveGesture(e.clientX, e.clientY, () => e.preventDefault());
    };

    const onMouseUp = () => {
      if (!gestureRef.current.isMouse) return;
      endGesture();
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });
    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [pageIndex, totalPages, triggerSnap, updateDragState]);

  const isDragging = !!dragState;
  const underPageIndex = isDragging
    ? dragState.dir === 'next'
      ? Math.min(totalPages - 1, pageIndex + 1)
      : pageIndex
    : pageIndex;

  const topPageIndex = isDragging
    ? dragState.dir === 'next'
      ? pageIndex
      : Math.max(0, pageIndex - 1)
    : null;

  const progress = isDragging ? Math.min(1, Math.abs(dragState.angle) / 172) : 0;

  return (
    <div ref={shellRef} className="mobile-book-shell">
      <div className="mobile-page-layer mobile-under-page">
        {renderPage(underPageIndex)}
        {isDragging && (
          <div
            className="mobile-under-shadow"
            style={{
              opacity:
                dragState.dir === 'next'
                  ? 0.45 * (1 - progress)
                  : 0.45 * progress,
            }}
          />
        )}
      </div>

      {isDragging && topPageIndex !== null && (
        <div
          className={`mobile-page-layer mobile-turning-sheet ${
            dragState.snapping ? 'snapping' : ''
          }`}
          style={{
            transform: `rotateY(${dragState.angle}deg)`,
          }}
        >
          <div className="mobile-sheet-front">
            {renderPage(topPageIndex)}
            <div
              className="mobile-curl-shade"
              style={{ opacity: 0.1 + progress * 0.34 }}
            />
          </div>
          <div className="mobile-sheet-back" />
        </div>
      )}
    </div>
  );
});
