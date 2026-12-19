import type { Variants } from "framer-motion";

/**
 * Curvas de aceleração e desaceleração (Slow In / Slow Out & Anticipation)
 * Calibradas para uma estética gastronômica internacional: fluida, contida e refinada.
 */
export const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_CLIP: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_ANTICIPATION: [number, number, number, number] = [0.32, 0, 0.2, 1];
export const EASE_SNAP: [number, number, number, number] = [0.2, 0.8, 0.2, 1];

/**
 * Molas calibradas (Rubber Banding, resposta tátil e Follow-through)
 */
export const SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 420,
  damping: 28,
  mass: 0.7,
};

export const SPRING_PILL = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

export const SPRING_FOLLOW_THROUGH = {
  type: "spring" as const,
  stiffness: 150,
  damping: 20,
  mass: 0.9,
};

export const SPRING_MAGNETIC = {
  stiffness: 190,
  damping: 18,
  mass: 0.35,
};

/**
 * Configurações de Viewport seguras para cards altos e dispositivos móveis
 */
export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.14 as const,
};

export const VIEWPORT_EAGER = {
  once: true,
  amount: 0.06 as const,
};

/**
 * Microinterações de botão: Squash and Stretch sutil + Anticipation + Doherty Threshold
 */
export const buttonTapSquash = {
  scaleX: 1.022,
  scaleY: 0.965,
  transition: { duration: 0.1, ease: EASE_SNAP },
};

export const buttonHoverLift = {
  y: -2,
  scale: 1.015,
  transition: { duration: 0.18, ease: EASE_SNAP },
};

/**
 * Container reutilizável para entradas sequenciais (Stagger)
 */
export function staggerContainer(
  staggerChildren = 0.075,
  delayChildren = 0.04
): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

/**
 * Variantes reutilizáveis
 */
export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: EASE_LUXURY,
    },
  },
};

export const fadeInVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.55,
      ease: EASE_LUXURY,
    },
  },
};

export const cardRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: EASE_LUXURY,
    },
  },
};

/**
 * Origin Awareness: filetes dourados expandem a partir da esquerda
 */
export const goldRuleVariants: Variants = {
  hidden: {
    scaleX: 0,
    opacity: 0,
  },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: EASE_CLIP,
    },
  },
};

/**
 * Follow-through: selo editorial com leve inércia residual após a imagem
 */
export const followThroughBadgeVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      ...SPRING_FOLLOW_THROUGH,
      delay: 0.28,
    },
  },
};

/**
 * Gaveta de navegação mobile (Origin Awareness a partir do topo)
 */
export const mobileDrawerVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -8,
    scaleY: 0.96,
    transition: {
      duration: 0.18,
      ease: EASE_ANTICIPATION,
    },
  },
  visible: {
    opacity: 1,
    y: 0,
    scaleY: 1,
    transition: {
      duration: 0.24,
      ease: EASE_LUXURY,
      when: "beforeChildren",
      staggerChildren: 0.04,
      delayChildren: 0.03,
    },
  },
};

export const mobileDrawerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -10,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.22,
      ease: EASE_LUXURY,
    },
  },
};
