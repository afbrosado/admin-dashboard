import {useThemeMode} from "../hooks/ThemeHook.tsx";

const ThemeSwitch = () => {

  const useTheme = useThemeMode();

  const {mode, toggle} = useTheme;

  return (
    <div className={`theme-switch-wrap ${mode}`} onClick={toggle}>
      <i className="bi bi-sun left-icon"></i>
      <i className="bi bi-moon right-icon"></i>
      <span className={`theme-switch-thumb ${mode}`}/>
    </div>
  )
}

export default ThemeSwitch;