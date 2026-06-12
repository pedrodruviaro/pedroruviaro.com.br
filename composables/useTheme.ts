type Theme = "light" | "dark"

/**
 * Controle de tema (claro/escuro).
 * O estado inicial visual é aplicado pelo script no-flash em nuxt.config (head),
 * então aqui apenas sincronizamos o estado reativo com o DOM no mount e
 * persistimos a escolha do usuário em localStorage.
 */
export const useTheme = () => {
  const theme = useState<Theme>("theme", () => "dark")

  const apply = (value: Theme) => {
    document.documentElement.classList.toggle("dark", value === "dark")
    try {
      localStorage.setItem("theme", value)
    } catch (e) {
      /* ignore */
    }
  }

  const init = () => {
    theme.value = document.documentElement.classList.contains("dark")
      ? "dark"
      : "light"
  }

  const toggle = () => {
    theme.value = theme.value === "dark" ? "light" : "dark"
    apply(theme.value)
  }

  const set = (value: Theme) => {
    theme.value = value
    apply(value)
  }

  return { theme, init, toggle, set }
}
