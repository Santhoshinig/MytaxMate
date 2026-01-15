import { useEffect, useRef, useState, ReactNode } from 'react';

interface AnimatedSectionProps {
    children: ReactNode;
    className?: string;
    animation?: 'reveal-up' | 'reveal-down' | 'reveal-left' | 'reveal-right' | 'scale-in' | 'bounce-in-down';
    delay?: number;
    threshold?: number;
}

const AnimatedSection = ({
    children,
    className = '',
    animation = 'reveal-up',
    delay = 0,
    threshold = 0.1
}: AnimatedSectionProps) => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, [threshold]);

    const getAnimationClass = () => {
        switch (animation) {
            case 'reveal-up': return 'reveal-on-scroll reveal-up';
            case 'reveal-down': return 'reveal-on-scroll reveal-down';
            case 'reveal-left': return 'reveal-on-scroll reveal-left';
            case 'reveal-right': return 'reveal-on-scroll reveal-right';
            case 'scale-in': return 'scale-in';
            case 'bounce-in-down': return 'bounce-in-down';
            default: return 'reveal-on-scroll reveal-up';
        }
    };

    return (
        <div
            ref={sectionRef}
            className={`${getAnimationClass()} ${isVisible ? 'is-visible' : ''} ${className}`}
            style={{ animationDelay: `${delay}ms`, transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

export default AnimatedSection;
