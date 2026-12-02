import React, { useRef, useEffect, useLayoutEffect, useId } from 'react';

interface HorizontalWheelRollerProps<T> {
    items: T[];
    selectedItem: T;
    onSelect: (item: T) => void;
    itemKey: (item: T) => string | number;
    getItemLabel?: (item: T) => string;
    renderItem?: (item: T, isSelected: boolean) => React.ReactNode;
    label?: string;
    displayValue?: string;
    className?: string;
}

function HorizontalWheelRoller<T>({
    items,
    selectedItem,
    onSelect,
    itemKey,
    getItemLabel,
    renderItem,
    label,
    displayValue,
    className = ""
}: HorizontalWheelRollerProps<T>) {
    const containerRef = useRef<HTMLDivElement>(null);
    const optionId = useId();
    const interacting = useRef(false);
    const selectedIndex = items.findIndex(item => itemKey(item) === itemKey(selectedItem));
    const latest = useRef({ items, selectedItem, itemKey, onSelect });
    useLayoutEffect(() => {
        latest.current = { items, selectedItem, itemKey, onSelect };
    }, [items, selectedItem, itemKey, onSelect]);

    const defaultRenderItem = (item: T, isSelected: boolean) => {
        const text = getItemLabel ? getItemLabel(item) : String(item);
        return (
            <div className={`
                flex flex-col items-center justify-center transition-all duration-500 ease-out
                ${isSelected ? 'scale-125' : 'scale-90'}
            `}>
                <span className={`
                    text-lg lg:text-xl font-black tracking-tighter transition-all duration-500
                    ${isSelected
                        ? 'text-[#e6c190] drop-shadow-[0_0_12px_rgba(230,193,144,0.6)]'
                        : 'text-[#c29b6d]'}
                `}>
                    {text}
                </span>
                <div className={`
                    w-1.5 h-1.5 rounded-full mt-2 transition-all duration-500
                    ${isSelected ? 'bg-[#ff4d00] shadow-[0_0_8px_#ff4d00]' : 'bg-[#1a110b]'}
                `} />
            </div>
        );
    };

    // Keep centering local: scrollIntoView can also move the surrounding controls.
    useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container || interacting.current) return;
        const active = container.children[selectedIndex] as HTMLElement | undefined;
        if (active) container.scrollTo({
            left: active.offsetLeft + active.offsetWidth / 2 - container.clientWidth / 2,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        });
    }, [selectedIndex, items]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        const observer = new ResizeObserver(() => {
            if (interacting.current) return;
            const active = container.querySelector<HTMLElement>('[data-active="true"]');
            if (active) container.scrollTo({
                left: active.offsetLeft + active.offsetWidth / 2 - container.clientWidth / 2,
                behavior: 'instant'
            });
        });
        observer.observe(container);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        let timeout: ReturnType<typeof setTimeout> | undefined;
        let drag: { id: number; x: number; scroll: number; moved: boolean; option: number | null } | null = null;
        let suppressClick = false;
        const clearTimer = () => clearTimeout(timeout);
        const options = () => Array.from(container.children) as HTMLElement[];
        const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const selectIndex = (index: number) => {
            const { items, itemKey, selectedItem, onSelect } = latest.current;
            const item = items[index];
            const element = options()[index];
            if (item === undefined || !element) return;
            if (itemKey(item) !== itemKey(selectedItem)) onSelect(item);
            container.scrollTo({
                left: element.offsetLeft + element.offsetWidth / 2 - container.clientWidth / 2,
                behavior: reducedMotion() ? 'instant' : 'smooth'
            });
        };
        const settle = () => {
            clearTimer();
            if (drag) return;
            interacting.current = false;
            container.style.scrollSnapType = '';
            const center = container.scrollLeft + container.clientWidth / 2;
            let nearest = 0;
            let distance = Infinity;
            options().forEach((element, index) => {
                const diff = Math.abs(element.offsetLeft + element.offsetWidth / 2 - center);
                if (diff < distance) { nearest = index; distance = diff; }
            });
            selectIndex(nearest);
        };
        const onScroll = () => {
            clearTimer();
            if (!drag) timeout = setTimeout(settle, 140);
        };
        const onWheel = (event: WheelEvent) => {
            if (event.ctrlKey || drag) return; // Preserve browser pinch-to-zoom.
            const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
            if (!delta) return;
            event.preventDefault();
            event.stopPropagation();
            clearTimer();
            interacting.current = true;
            container.style.scrollSnapType = 'none';
            const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? container.clientWidth : 1;
            const step = options()[0]?.offsetWidth ?? 90;
            // Wheel notches move at most one option; small trackpad deltas stay fluid.
            container.scrollLeft += Math.max(-step, Math.min(step, delta * unit));
            timeout = setTimeout(settle, 140);
        };
        const onPointerDown = (event: PointerEvent) => {
            // Touch retains native scrolling, momentum and vertical page gestures.
            suppressClick = false;
            if (event.pointerType === 'touch' || event.button !== 0 || drag) return;
            event.preventDefault();
            clearTimer();
            container.focus({ preventScroll: true });
            container.setPointerCapture(event.pointerId);
            const option = (event.target as Element).closest<HTMLElement>('[data-roller-option]');
            drag = { id: event.pointerId, x: event.clientX, scroll: container.scrollLeft, moved: false,
                option: option ? Number(option.dataset.rollerOption) : null };
            interacting.current = true;
        };
        const onPointerMove = (event: PointerEvent) => {
            if (!drag || event.pointerId !== drag.id) return;
            const delta = event.clientX - drag.x;
            if (!drag.moved && Math.abs(delta) < 4) return;
            drag.moved = true;
            suppressClick = true;
            container.dataset.dragging = 'true';
            container.style.scrollSnapType = 'none';
            container.scrollLeft = drag.scroll - delta;
        };
        const endDrag = (event: PointerEvent) => {
            if (!drag || event.pointerId !== drag.id) return;
            const finished = drag;
            drag = null;
            delete container.dataset.dragging;
            if (container.hasPointerCapture(event.pointerId)) container.releasePointerCapture(event.pointerId);
            if (!finished.moved && finished.option !== null && event.type === 'pointerup') {
                interacting.current = false;
                suppressClick = true;
                selectIndex(finished.option);
            } else {
                settle();
            }
        };
        const onClick = (event: MouseEvent) => {
            if (suppressClick) { event.preventDefault(); suppressClick = false; return; }
            const option = (event.target as Element).closest<HTMLElement>('[data-roller-option]');
            if (option) { clearTimer(); selectIndex(Number(option.dataset.rollerOption)); }
        };
        const onKeyDown = (event: KeyboardEvent) => {
            const { items, itemKey, selectedItem } = latest.current;
            const index = items.findIndex(item => itemKey(item) === itemKey(selectedItem));
            const target = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: items.length - 1 }[event.key];
            if (target === undefined) return;
            event.preventDefault();
            event.stopPropagation();
            clearTimer();
            selectIndex(Math.max(0, Math.min(items.length - 1, target)));
        };
        container.addEventListener('wheel', onWheel, { passive: false });
        container.addEventListener('scroll', onScroll, { passive: true });
        container.addEventListener('pointerdown', onPointerDown);
        container.addEventListener('pointermove', onPointerMove);
        container.addEventListener('pointerup', endDrag);
        container.addEventListener('pointercancel', endDrag);
        container.addEventListener('lostpointercapture', endDrag);
        container.addEventListener('click', onClick);
        container.addEventListener('keydown', onKeyDown);
        return () => {
            clearTimer();
            interacting.current = false;
            container.removeEventListener('wheel', onWheel);
            container.removeEventListener('scroll', onScroll);
            container.removeEventListener('pointerdown', onPointerDown);
            container.removeEventListener('pointermove', onPointerMove);
            container.removeEventListener('pointerup', endDrag);
            container.removeEventListener('pointercancel', endDrag);
            container.removeEventListener('lostpointercapture', endDrag);
            container.removeEventListener('click', onClick);
            container.removeEventListener('keydown', onKeyDown);
        };
    }, []);

    return (
        <div className={`flex flex-col gap-1 lg:gap-1.5 ${className}`}>
            {label && (
                <div className="flex justify-between items-center px-1">
                    <span className="text-[9px] lg:text-[10px] text-[#c29b6d] font-black uppercase tracking-[0.2em]">{label}</span>
                    {displayValue && (
                        <span className="text-[9px] lg:text-[10px] font-bold text-[#e6c190] bg-[#0a0705] px-2 lg:px-3 py-0.5 rounded-full border border-[#3a2216] shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)]">
                            {displayValue}
                        </span>
                    )}
                </div>
            )}

            <div className="relative group h-16 lg:h-20">


                {/* Glass Cover Effect - Borderless, recessed into wood */}
                <div className="absolute inset-0 rounded-2xl shadow-[inset_0_8px_20px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.05)] pointer-events-none z-30 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/20 opacity-20" />
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/10" />
                </div>

                {/* Side Vignettes */}
                <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#050302] via-[#050302]/50 to-transparent z-20 pointer-events-none rounded-l-2xl" />
                <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#050302] via-[#050302]/50 to-transparent z-20 pointer-events-none rounded-r-2xl" />

                {/* The Roller Content */}
                <div
                    ref={containerRef}
                    role="listbox"
                    aria-label={label}
                    aria-orientation="horizontal"
                    aria-activedescendant={selectedIndex >= 0 ? `${optionId}-${selectedIndex}` : undefined}
                    tabIndex={0}
                    style={{ paddingInline: 'calc(50% - var(--roller-item-width) / 2)', userSelect: 'none', WebkitUserSelect: 'none' }}
                    className="flex h-full overflow-x-auto snap-x snap-mandatory [--roller-item-width:70px] lg:[--roller-item-width:90px] no-scrollbar select-none cursor-grab data-[dragging=true]:cursor-grabbing overscroll-x-contain focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#c29b6d]/60 bg-[#050302] rounded-2xl items-center relative z-0 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]"
                >
                    {items.map((item, index) => {
                        const key = itemKey(item);
                        const isSelected = key === itemKey(selectedItem);
                        const isNeighbor = Math.abs(index - selectedIndex) === 1;
                        return (
                            <div
                                key={key}
                                id={`${optionId}-${index}`}
                                role="option"
                                aria-selected={isSelected}
                                data-roller-option={index}
                                data-active={isSelected}
                                className={`snap-center flex-shrink-0 flex items-center justify-center w-[var(--roller-item-width)] transition-opacity duration-300 ${isSelected ? 'opacity-100' : isNeighbor ? 'opacity-60' : 'opacity-25'}`}
                            >
                                {renderItem ? renderItem(item, isSelected) : defaultRenderItem(item, isSelected)}
                            </div>
                        );
                    })}
                </div>

                {/* Internal Scale Markings */}
                <div className="absolute inset-x-0 bottom-2 flex justify-between px-4 opacity-20 pointer-events-none z-10">
                    {Array.from({ length: 20 }).map((_, i) => (
                        <div key={i} className={`w-[1px] bg-[#c29b6d] ${i % 5 === 0 ? 'h-3' : 'h-1.5'}`} />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default HorizontalWheelRoller;
