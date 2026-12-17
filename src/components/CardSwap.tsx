import React, {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  ReactElement,
  ReactNode,
  RefObject,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from 'react';
import gsap from 'gsap';

export interface CardSwapProps {
  width?: number | string;
  height?: number | string;
  cardDistance?: number;
  verticalDistance?: number;
  delay?: number;
  autoPlay?: boolean;
  pauseOnHover?: boolean;
  swapOnClick?: boolean;
  onCardClick?: (idx: number) => void;
  onActiveIndexChange?: (idx: number) => void;
  skewAmount?: number;
  easing?: 'linear' | 'elastic';
  children: ReactNode;
}

export interface CardSwapHandle {
  next: () => void;
  prev: () => void;
}

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  customClass?: string;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ customClass = '', className = '', ...rest }, ref) => (
    <div
      ref={ref}
      {...rest}
      className={`absolute top-1/2 left-1/2 rounded-2xl border border-[#D7C6F3] bg-[#FFF9FE] shadow-[0_22px_50px_rgba(23,22,30,0.16)] [transform-style:preserve-3d] [will-change:transform] [backface-visibility:hidden] ${customClass} ${className}`.trim()}
    />
  )
);

Card.displayName = 'Card';

type CardRef = RefObject<HTMLDivElement | null>;

interface Slot {
  x: number;
  y: number;
  z: number;
  zIndex: number;
}

const makeSlot = (i: number, distX: number, distY: number, total: number): Slot => ({
  x: i * distX,
  y: -i * distY,
  z: -i * distX * 1.5,
  zIndex: total - i,
});

const placeNow = (el: HTMLElement, slot: Slot, skew: number) =>
  gsap.set(el, {
    x: slot.x,
    y: slot.y,
    z: slot.z,
    xPercent: -50,
    yPercent: -50,
    skewY: skew,
    opacity: 1,
    transformOrigin: 'center center',
    zIndex: slot.zIndex,
    force3D: true,
  });

export const CardSwap = forwardRef<CardSwapHandle, CardSwapProps>(
  (
    {
      width = 460,
      height = 330,
      cardDistance = 42,
      verticalDistance = 38,
      delay = 4200,
      autoPlay = true,
      pauseOnHover = true,
      swapOnClick = true,
      onCardClick,
      onActiveIndexChange,
      skewAmount = 4,
      easing = 'elastic',
      children,
    },
    ref
  ) => {
    const config = useMemo(
      () =>
        easing === 'elastic'
          ? {
              ease: 'elastic.out(0.6, 0.9)',
              durDrop: 0.72,
              durMove: 1.05,
              durReturn: 1.05,
              promoteOverlap: 0.8,
              returnDelay: 0.08,
            }
          : {
              ease: 'power2.inOut',
              durDrop: 0.55,
              durMove: 0.65,
              durReturn: 0.65,
              promoteOverlap: 0.55,
              returnDelay: 0.15,
            },
      [easing]
    );

    const childArr = useMemo(
      () => Children.toArray(children) as ReactElement<CardProps>[],
      [children]
    );

    const refs = useMemo<CardRef[]>(
      () => childArr.map(() => React.createRef<HTMLDivElement>()),
      [childArr.length]
    );

    const order = useRef<number[]>(Array.from({ length: childArr.length }, (_, i) => i));
    const tlRef = useRef<gsap.core.Timeline | null>(null);
    const intervalRef = useRef<number>(0);
    const isAnimatingRef = useRef<boolean>(false);
    const isHoveredRef = useRef<boolean>(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      order.current = Array.from({ length: childArr.length }, (_, i) => i);
      isAnimatingRef.current = false;
      const total = refs.length;
      refs.forEach((r, i) => {
        if (r.current) {
          placeNow(r.current, makeSlot(i, cardDistance, verticalDistance, total), skewAmount);
        }
      });
      if (total > 0) {
        onActiveIndexChange?.(0);
      }
    }, [childArr.length, cardDistance, verticalDistance, skewAmount, refs, onActiveIndexChange]);

    const swapNext = useCallback(() => {
      if (order.current.length < 2 || isAnimatingRef.current) return;
      const [front, ...rest] = order.current;
      const elFront = refs[front]?.current;
      if (!elFront) return;

      isAnimatingRef.current = true;
      const nextOrder = [...rest, front];
      order.current = nextOrder;
      onActiveIndexChange?.(nextOrder[0]);

      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduced) {
        nextOrder.forEach((idx, i) => {
          const el = refs[idx]?.current;
          if (el) placeNow(el, makeSlot(i, cardDistance, verticalDistance, refs.length), skewAmount);
        });
        isAnimatingRef.current = false;
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimatingRef.current = false;
        },
      });
      tlRef.current = tl;

      tl.to(elFront, {
        y: '+=240',
        opacity: 0.25,
        duration: config.durDrop,
        ease: 'power2.in',
      });

      tl.addLabel('promote', `-=${config.durDrop * config.promoteOverlap}`);
      rest.forEach((idx, i) => {
        const el = refs[idx]?.current;
        if (!el) return;
        const slot = makeSlot(i, cardDistance, verticalDistance, refs.length);
        tl.set(el, { zIndex: slot.zIndex }, 'promote');
        tl.to(
          el,
          {
            x: slot.x,
            y: slot.y,
            z: slot.z,
            opacity: 1,
            duration: config.durMove,
            ease: config.ease,
          },
          `promote+=${i * 0.08}`
        );
      });

      const backSlot = makeSlot(refs.length - 1, cardDistance, verticalDistance, refs.length);
      tl.addLabel('return', `promote+=${config.durMove * config.returnDelay}`);
      tl.call(
        () => {
          gsap.set(elFront, { zIndex: backSlot.zIndex });
        },
        undefined,
        'return'
      );

      tl.to(
        elFront,
        {
          x: backSlot.x,
          y: backSlot.y,
          z: backSlot.z,
          opacity: 1,
          duration: config.durReturn,
          ease: config.ease,
        },
        'return'
      );
    }, [cardDistance, verticalDistance, skewAmount, config, refs, onActiveIndexChange]);

    const swapPrev = useCallback(() => {
      if (order.current.length < 2 || isAnimatingRef.current) return;
      const prevOrder = [
        order.current[order.current.length - 1],
        ...order.current.slice(0, -1),
      ];
      const backIdx = prevOrder[0];
      const elBack = refs[backIdx]?.current;
      if (!elBack) return;

      isAnimatingRef.current = true;
      order.current = prevOrder;
      onActiveIndexChange?.(backIdx);

      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduced) {
        prevOrder.forEach((idx, i) => {
          const el = refs[idx]?.current;
          if (el) placeNow(el, makeSlot(i, cardDistance, verticalDistance, refs.length), skewAmount);
        });
        isAnimatingRef.current = false;
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimatingRef.current = false;
        },
      });
      tlRef.current = tl;

      const frontSlot = makeSlot(0, cardDistance, verticalDistance, refs.length);
      tl.to(elBack, {
        x: '-=120',
        y: '+=80',
        opacity: 0.7,
        duration: 0.25,
        ease: 'power2.out',
      });

      tl.call(() => {
        gsap.set(elBack, { zIndex: frontSlot.zIndex });
      });

      prevOrder.slice(1).forEach((idx, i) => {
        const el = refs[idx]?.current;
        if (!el) return;
        const slot = makeSlot(i + 1, cardDistance, verticalDistance, refs.length);
        tl.set(el, { zIndex: slot.zIndex }, '<');
        tl.to(
          el,
          {
            x: slot.x,
            y: slot.y,
            z: slot.z,
            duration: config.durMove,
            ease: config.ease,
          },
          '<'
        );
      });

      tl.to(
        elBack,
        {
          x: frontSlot.x,
          y: frontSlot.y,
          z: frontSlot.z,
          opacity: 1,
          duration: config.durReturn,
          ease: config.ease,
        },
        '<'
      );
    }, [cardDistance, verticalDistance, skewAmount, config, refs, onActiveIndexChange]);

    useImperativeHandle(
      ref,
      () => ({
        next: swapNext,
        prev: swapPrev,
      }),
      [swapNext, swapPrev]
    );

    useEffect(() => {
      window.clearInterval(intervalRef.current);
      if (!autoPlay || childArr.length < 2) return;

      intervalRef.current = window.setInterval(() => {
        if (!pauseOnHover || !isHoveredRef.current) {
          swapNext();
        }
      }, delay);

      return () => {
        window.clearInterval(intervalRef.current);
      };
    }, [autoPlay, pauseOnHover, delay, swapNext, childArr.length]);

    useEffect(() => {
      return () => {
        window.clearInterval(intervalRef.current);
        tlRef.current?.kill();
      };
    }, []);

    const rendered = childArr.map((child, i) =>
      isValidElement<CardProps>(child)
        ? cloneElement(child, {
            key: i,
            ref: refs[i],
            style: { width, height, ...(child.props.style ?? {}) },
            onClick: (e: React.MouseEvent<HTMLDivElement>) => {
              child.props.onClick?.(e);
              if (swapOnClick) {
                swapNext();
              }
              onCardClick?.(i);
            },
          } as CardProps & React.RefAttributes<HTMLDivElement>)
        : child
    );

    return (
      <div
        ref={containerRef}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        className="relative perspective-[1200px] transform-gpu select-none"
        style={{ width, height }}
      >
        <div className="absolute inset-0 [transform-style:preserve-3d]">{rendered}</div>
      </div>
    );
  }
);

CardSwap.displayName = 'CardSwap';

export default CardSwap;
