'use client';
import { forwardRef, useImperativeHandle, useRef, useEffect, type CSSProperties } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { pages } from '@/data/yearbook';
import BookPage from './BookPage';
interface PageFlip {
  flipNext: (corner: string) => void;
  flipPrev: (corner: string) => void;
  flip: (index: number, corner: string) => void;
  getCurrentPageIndex: () => number;
  getOrientation: () => string;
  getBoundsRect: () => { left: number; top: number; width: number; height: number };
  getSettings: () => { width: number; height: number; usePortrait: boolean };
  update: () => void;
}
export interface FlipbookHandle {
  next: () => void;
  prev: () => void;
  go: (index: number) => void;
  engine: () => PageFlip | undefined;
}
interface Props {
  width: number;
  height: number;
  mobile: boolean;
  initial: number;
  reduced: boolean;
  onFlip: (index: number) => void;
  onState: (state: string) => void;
}
const Flipbook = forwardRef<FlipbookHandle, Props>(
  ({ width, height, mobile, initial, reduced, onFlip, onState }, ref) => {
    const book = useRef<{ pageFlip: () => PageFlip }>(null);
    const handlers = useRef({ onFlip, onState });
    useEffect(() => {
      handlers.current = { onFlip, onState };
    }, [onFlip, onState]);
    useEffect(() => {
      const guard = (event: Event) => {
        const target = event.target as Element;
        if (
          target.closest('.physical-book') &&
          target.closest('button,a,input,textarea,select,video,audio')
        )
          event.stopPropagation();
      };
      document.addEventListener('mousedown', guard, true);
      document.addEventListener('touchstart', guard, true);
      return () => {
        document.removeEventListener('mousedown', guard, true);
        document.removeEventListener('touchstart', guard, true);
      };
    }, []);
    // Update the existing engine on resize instead of remounting its global pointer listeners.
    useEffect(() => {
      let frame = 0;
      const resize = () => {
        const engine = book.current?.pageFlip();
        if (!engine) {
          frame = requestAnimationFrame(resize);
          return;
        }
        Object.assign(engine.getSettings(), { width, height, usePortrait: mobile });
        const element = document.querySelector<HTMLElement>('.physical-book');
        if (element) {
          element.style.minWidth = `${width * (mobile ? 1 : 2)}px`;
          element.style.minHeight = `${height}px`;
        }
        engine.update();
      };
      frame = requestAnimationFrame(resize);
      return () => cancelAnimationFrame(frame);
    }, [width, height, mobile]);
    useImperativeHandle(
      ref,
      () => ({
        next: () => book.current?.pageFlip()?.flipNext('bottom'),
        prev: () => book.current?.pageFlip()?.flipPrev('bottom'),
        go: (index) => book.current?.pageFlip()?.flip(index, 'bottom'),
        engine: () => book.current?.pageFlip(),
      }),
      [],
    );
    return (
      <HTMLFlipBook
        ref={book}
        width={width}
        height={height}
        size="fixed"
        minWidth={120}
        maxWidth={700}
        minHeight={160}
        maxHeight={940}
        style={
          { width: width * (mobile ? 1 : 2), height, '--page-scale': width / 480 } as CSSProperties
        }
        className="physical-book"
        startPage={initial}
        drawShadow
        flippingTime={reduced ? 100 : 850}
        usePortrait={mobile}
        startZIndex={0}
        autoSize={false}
        maxShadowOpacity={0.23}
        showCover
        mobileScrollSupport={false}
        clickEventForward
        renderOnlyPageLengthChange
        useMouseEvents
        swipeDistance={30}
        showPageCorners
        disableFlipByClick={false}
        onFlip={(e) => handlers.current.onFlip(e.data)}
        onChangeState={(e) => handlers.current.onState(e.data)}
        onInit={(e) => handlers.current.onFlip(e.data.page)}
      >
        {pages.map((page) => (
          <BookPage key={page.id} page={page} />
        ))}
      </HTMLFlipBook>
    );
  },
);
Flipbook.displayName = 'Flipbook';
export default Flipbook;
