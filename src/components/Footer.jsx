import {useTranslation} from "react-i18next"
import github from '../assets/images/github.webp'
import telegram from '../assets/images/telegram.png'

export default function Footer() {
    const {i18n, t} = useTranslation()

    const links = [
        {url: '#', link: t('home')},
        {url: '#about', link: t('about')},
        {url: '#skills', link: t('mySkills')},
        {url: '#portfolio', link: t('portfolio')},
        {url: '#contacts', link: t('contacts')}
    ]

    return (
        <footer className="footer">
            <div className="footer__inner container">
                <ul className="footer__list">
                    {links.map(link =>
                        <li key={link.link}><a href={link.url} className="nav__list_link">{link.link}</a></li>
                    )}
                </ul>

                <div className="footer__contacts">
                    <h3 className="footer__contacts_title">{t('contactMe')}</h3>
                    <div className="footer__contacts_links">
                        <a className="footer__contacts_link" href="tel:+998946592440">+998 94 659 24 40</a>
                        <a className="footer__contacts_link" href="mailto:humoun746@gmail.com">humoun746@gmail.com</a>
                    </div>
                </div>

                <div className="footer__social">
                    <h3 className="footer__social_title">{t('social')}</h3>
                    <div className="footer__social_links">
                        <a href="https://t.me/khum25"><img src={telegram} alt="" /></a>
                        <a href="https://github.com/humoun746"><img src={github} alt="" /></a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
