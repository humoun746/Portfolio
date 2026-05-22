import {useTranslation} from "react-i18next"

export default function Header() {
    const {i18n, t} = useTranslation()
    
    const changeLang = () => {
        const newLang = i18n.language === 'ru' ? 'en' : 'ru'
        i18n.changeLanguage(newLang)
        localStorage.setItem('lang', newLang)
    }

    const links = [
        {url: '#', link: t('home')},
        {url: '#about', link: t('about')},
        {url: '#skills', link: t('mySkills')},
        {url: '#portfolio', link: t('portfolio')},
        {url: '#contacts', link: t('contacts')}
    ]

    return (
        <header className="header">
            <nav className="nav">
                <div className="nav__inner container">
                    <ul className="nav__list">
                        {links.map(link =>
                            <li key={link.link}><a href={link.url} className="nav__list_link">{link.link}</a></li>
                        )}
                    </ul>
                    <button className="nav__lang" onClick={changeLang}>{i18n.language.toUpperCase()}</button>
                </div>
            </nav>
            <div className="hero container">
                <h1 className="hero__title">{t('heroTitle')}</h1>
                <div className="hero__btns">
                    <a className="hero__btn" href="#portfolio">{t('myProjects')}</a>
                    <a className="hero__btn" href="#contacts">{t('contact')}</a>
                </div>
            </div>
        </header>
    )
}
