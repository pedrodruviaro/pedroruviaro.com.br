/**
 * Estado compartilhado de scroll entre o Header e o Hero.
 *
 * `scrolled` fica verdadeiro quando o usuário rola além da altura do header,
 * permitindo que o header exiba a foto de perfil (e vire um menu "limpo") e
 * que o Hero esconda a sua própria foto. O Header mede a própria altura no
 * mount e atualiza `headerHeight`.
 */
export const useHeaderScroll = () => {
  const headerHeight = useState("header-height", () => 88)
  const { y } = useWindowScroll()

  const scrolled = computed(() => y.value > headerHeight.value)

  return { scrolled, headerHeight }
}