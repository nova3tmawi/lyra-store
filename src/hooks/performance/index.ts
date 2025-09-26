// src/hooks/performance/index.ts - LYRA STOREFRONT Final Fixed Performance Hooks

import { 
  useState, 
  useEffect, 
  useCallback, 
  useMemo, 
  useRef, 
  useLayoutEffect,
  DependencyList 
} from 'react';

// 🔥 Advanced Debounce Hook with Cleanup
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// 🔥 Throttle Hook for Performance
export function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T {
  const lastCallTime = useRef<number>(0);
  const lastResult = useRef<ReturnType<T>>();

  return useCallback(
    ((...args: Parameters<T>) => {
      const now = Date.now();
      
      if (now - lastCallTime.current >= delay) {
        lastCallTime.current = now;
        lastResult.current = callback(...args);
      }
      
      return lastResult.current;
    }) as T,
    [callback, delay]
  );
}

// 🔥 Virtual Scrolling Hook
interface VirtualScrollOptions {
  itemHeight: number;
  containerHeight: number;
  overscan?: number;
}

interface VirtualScrollResult {
  startIndex: number;
  endIndex: number;
  totalHeight: number;
  offsetY: number;
  visibleItems: number;
}

export function useVirtualScroll<T>(
  items: T[],
  options: VirtualScrollOptions
): VirtualScrollResult {
  const { itemHeight, containerHeight, overscan = 5 } = options;
  // 🔥 Fixed: Provide initial value for useState
  const [scrollTop, setScrollTop] = useState<number>(0);

  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const endIndex = Math.min(
    items.length - 1,
    Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan
  );

  const totalHeight = items.length * itemHeight;
  const offsetY = startIndex * itemHeight;
  const visibleItems = endIndex - startIndex + 1;

  const handleScroll = useThrottle((event: Event) => {
    const target = event.target as HTMLElement;
    setScrollTop(target.scrollTop);
  }, 16);

  useEffect(() => {
    const container = document.querySelector('[data-virtual-scroll]');
    if (container) {
      container.addEventListener('scroll', handleScroll, { passive: true });
      return () => container.removeEventListener('scroll', handleScroll);
    }
    // 🔥 Fixed: Explicit return for all code paths
    return () => {};
  }, [handleScroll]);

  return {
    startIndex,
    endIndex,
    totalHeight,
    offsetY,
    visibleItems,
  };
}

// 🔥 Intersection Observer Hook for Lazy Loading
interface IntersectionOptions extends IntersectionObserverInit {
  freezeOnceVisible?: boolean;
}

export function useIntersectionObserver(
  // 🔥 Fixed: Accept both Element and null in the ref
  elementRef: React.RefObject<Element | null>,
  options: IntersectionOptions = {}
): IntersectionObserverEntry | null {
  // 🔥 Fixed: Provide initial value for useState
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  const { threshold = 0, root = null, rootMargin = '0%', freezeOnceVisible = false } = options;

  const frozen = entry?.isIntersecting && freezeOnceVisible;

  const updateEntry = useCallback(
    ([entry]: IntersectionObserverEntry[]): void => {
      setEntry(entry || null);
    },
    []
  );

  useEffect(() => {
    const node = elementRef?.current;
    const hasIOSupport = !!window.IntersectionObserver;

    if (!hasIOSupport || frozen || !node) return;

    const observerParams = { threshold, root, rootMargin };
    const observer = new IntersectionObserver(updateEntry, observerParams);

    observer.observe(node);

    return () => observer.disconnect();
  }, [elementRef, threshold, root, rootMargin, updateEntry, frozen]);

  return entry;
}

// 🔥 Image Lazy Loading Hook
interface LazyImageOptions {
  rootMargin?: string;
  threshold?: number;
  placeholder?: string;
  fallback?: string;
}

export function useLazyImage(
  src: string,
  options: LazyImageOptions = {}
) {
  const [imageSrc, setImageSrc] = useState<string>(options.placeholder || '');
  const [imageError, setImageError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  // 🔥 Fixed: Use Element | null type for broader compatibility
  const elementRef = useRef<Element | null>(null);
  
  const entry = useIntersectionObserver(elementRef, {
    threshold: options.threshold || 0.1,
    rootMargin: options.rootMargin || '50px',
    freezeOnceVisible: true,
  });

  useEffect(() => {
    if (entry?.isIntersecting) {
      setIsLoading(true);
      setImageError(false);

      const imageLoader = new Image();
      
      imageLoader.onload = () => {
        setImageSrc(src);
        setIsLoading(false);
      };
      
      imageLoader.onerror = () => {
        setImageError(true);
        setIsLoading(false);
        if (options.fallback) {
          setImageSrc(options.fallback);
        }
      };
      
      imageLoader.src = src;
    }
  }, [entry?.isIntersecting, src, options.fallback]);

  return {
    ref: elementRef,
    src: imageSrc,
    isLoading,
    hasError: imageError,
  };
}

// 🔥 Memory-Efficient List Hook
export function useMemoryEfficientList<T>(
  items: T[],
  maxVisibleItems: number = 50
) {
  // 🔥 Fixed: Provide initial value for useState
  const [visibleRange, setVisibleRange] = useState<{ start: number; end: number }>({ 
    start: 0, 
    end: maxVisibleItems 
  });
  
  const visibleItems = useMemo(() => {
    return items.slice(visibleRange.start, visibleRange.end);
  }, [items, visibleRange]);

  const loadMore = useCallback(() => {
    setVisibleRange(prev => ({
      start: prev.start,
      end: Math.min(prev.end + maxVisibleItems, items.length)
    }));
  }, [items.length, maxVisibleItems]);

  const loadPrevious = useCallback(() => {
    setVisibleRange(prev => ({
      start: Math.max(0, prev.start - maxVisibleItems),
      end: prev.end
    }));
  }, [maxVisibleItems]);

  const resetRange = useCallback(() => {
    setVisibleRange({ start: 0, end: maxVisibleItems });
  }, [maxVisibleItems]);

  return {
    visibleItems,
    loadMore,
    loadPrevious,
    resetRange,
    hasMore: visibleRange.end < items.length,
    hasPrevious: visibleRange.start > 0,
  };
}

// 🔥 Performance Monitor Hook
interface PerformanceData {
  renderCount: number;
  lastRenderTime: number;
  averageRenderTime: number;
  totalRenderTime: number;
}

export function usePerformanceMonitor(componentName: string): PerformanceData {
  const renderCount = useRef(0);
  const renderTimes = useRef<number[]>([]);
  const startTime = useRef<number>(0);

  useLayoutEffect(() => {
    startTime.current = performance.now();
  });

  useEffect(() => {
    const endTime = performance.now();
    const renderTime = endTime - startTime.current;
    
    renderCount.current += 1;
    renderTimes.current.push(renderTime);
    
    // Keep only last 100 render times for memory efficiency
    if (renderTimes.current.length > 100) {
      renderTimes.current = renderTimes.current.slice(-100);
    }

    // Log performance in development only
    if (process.env.NODE_ENV === 'development' && renderTime > 16) {
      console.warn(
        `⚠️ Slow render detected in ${componentName}: ${renderTime.toFixed(2)}ms`
      );
    }
  });

  // 🔥 Fixed: Create stable reference with useMemo
  return useMemo((): PerformanceData => ({
    renderCount: renderCount.current,
    lastRenderTime: renderTimes.current[renderTimes.current.length - 1] || 0,
    averageRenderTime: renderTimes.current.length 
      ? renderTimes.current.reduce((sum, time) => sum + time, 0) / renderTimes.current.length 
      : 0,
    totalRenderTime: renderTimes.current.reduce((sum, time) => sum + time, 0),
  }), [renderCount.current, renderTimes.current.length]);
}

// 🔥 Memoized Callback with Deep Comparison
export function useDeepCallback<T extends (...args: any[]) => any>(
  callback: T,
  deps: DependencyList
): T {
  const previousDeps = useRef<DependencyList>();
  const previousCallback = useRef<T>(callback);

  const hasChanged = useMemo(() => {
    if (!previousDeps.current) return true;
    
    return deps.some((dep, index) => {
      const prevDep = previousDeps.current?.[index];
      return !Object.is(dep, prevDep);
    });
  }, deps);

  if (hasChanged) {
    previousDeps.current = deps;
    previousCallback.current = callback;
  }

  return previousCallback.current;
}

// 🔥 Resource Preloader Hook
export function useResourcePreloader(resources: string[]) {
  const [loadedResources, setLoadedResources] = useState<Set<string>>(new Set());
  const [failedResources, setFailedResources] = useState<Set<string>>(new Set());

  useEffect(() => {
    resources.forEach(resource => {
      // Skip if already processed
      if (loadedResources.has(resource) || failedResources.has(resource)) {
        return;
      }

      // Preload images
      if (resource.match(/\.(jpg|jpeg|png|gif|webp|avif)$/i)) {
        const img = new Image();
        img.onload = () => {
          setLoadedResources(prev => new Set([...prev, resource]));
        };
        img.onerror = () => {
          setFailedResources(prev => new Set([...prev, resource]));
        };
        img.src = resource;
      }
      // Preload other resources
      else {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = resource;
        link.onload = () => {
          setLoadedResources(prev => new Set([...prev, resource]));
        };
        link.onerror = () => {
          setFailedResources(prev => new Set([...prev, resource]));
        };
        document.head.appendChild(link);
      }
    });
  }, [resources, loadedResources, failedResources]);

  return {
    loadedCount: loadedResources.size,
    failedCount: failedResources.size,
    totalCount: resources.length,
    isComplete: loadedResources.size + failedResources.size === resources.length,
    loadedResources: Array.from(loadedResources),
    failedResources: Array.from(failedResources),
  };
}

// 🔥 Export object with proper typing
const PerformanceHooks = {
  useDebounce,
  useThrottle,
  useVirtualScroll,
  useIntersectionObserver,
  useLazyImage,
  useMemoryEfficientList,
  usePerformanceMonitor,
  useDeepCallback,
  useResourcePreloader,
} as const;

export default PerformanceHooks;