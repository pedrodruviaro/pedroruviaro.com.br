import { prefersReducedMotion } from "~/utils/motion"

/**
 * "Ver como robô" da landing /consultoria-seo: alterna a página entre o design
 * normal e a leitura de um buscador. A troca usa a View Transitions API: o
 * estado novo entra por uma varredura de cima para baixo (CSS em
 * layouts/landing.vue). Sem suporte ou com menos movimento, troca na hora.
 */
export const useRobotView = () => {
  const robot = useState("landing-robot", () => false)
  // A linha da varredura só existe durante a transição
  const scanning = useState("landing-robot-scan", () => false)

  const apply = () => {
    robot.value = !robot.value
    // Elementos que ainda esperavam a entrada aparecem já no estado final
    document
      .querySelectorAll<HTMLElement>('[data-inview="out"]')
      .forEach((element) => (element.dataset.inview = "in"))
    return nextTick()
  }

  const toggle = async () => {
    if (!document.startViewTransition || prefersReducedMotion()) {
      return apply()
    }
    const root = document.documentElement
    root.dataset.lpScan = ""
    const transition = document.startViewTransition(() => {
      scanning.value = true
      return apply()
    })
    try {
      await transition.finished
    } finally {
      scanning.value = false
      delete root.dataset.lpScan
    }
  }

  return { robot, scanning, toggle }
}
