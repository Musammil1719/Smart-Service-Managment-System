import { useTheme } from '../context/useTheme'

function Settings() {
  const { theme, setTheme } = useTheme()

  return (
    <section className="container py-4 settings-page">
      <div className="mb-4">
        <h1 className="h2 mb-2">Settings</h1>
        <p className="text-body-secondary mb-0">Customize your application preferences.</p>
      </div>
      <div className="card settings-card">
        <div className="card-body p-4">
          <h2 className="h5 mb-1">Appearance</h2>
          <p className="text-body-secondary mb-3">Choose the theme used across the application.</p>
          <fieldset className="settings-theme-options">
            <legend className="visually-hidden">Application theme</legend>
            {['light', 'dark'].map((option) => (
              <label className="settings-theme-option" htmlFor={`theme-${option}`} key={option}>
                <input
                  checked={theme === option}
                  id={`theme-${option}`}
                  name="theme"
                  onChange={() => setTheme(option)}
                  type="radio"
                  value={option}
                />
                <span className="settings-theme-icon" aria-hidden="true">
                  <i className={`bi ${option === 'light' ? 'bi-sun' : 'bi-moon-stars'}`} />
                </span>
                <span>
                  <span className="d-block fw-semibold">
                    {option === 'light' ? 'Light' : 'Dark'}
                  </span>
                  <span className="small text-body-secondary">
                    {option === 'light' ? 'Bright surfaces and blue accents' : 'Dark navy surfaces and blue accents'}
                  </span>
                </span>
              </label>
            ))}
          </fieldset>
        </div>
      </div>
    </section>
  )
}

export default Settings
