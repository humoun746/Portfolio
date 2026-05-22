import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import profile from '../assets/images/person.png'
import html from '../assets/images/html.png'
import css from '../assets/images/css.png'
import sass from '../assets/images/sass.png'
import js from '../assets/images/js.png'
import react from '../assets/images/react.png'
import toDoList from '../assets/images/ToDoList.png'
import perfumeLine from '../assets/images/PerfumeLine.jpg'
import fengShui from '../assets/images/FengShui.png'
import porsche from '../assets/images/Porsche.png'
import mountain from '../assets/images/Mountain.png'
import clothing from '../assets/images/Clothing.png'
import phone from '../assets/images/phone.png'
import location from '../assets/images/location.webp'
import mail from '../assets/images/mail.webp'

export default function Main() {
    const {i18n, t} = useTranslation()

    const projects = [
        {img: toDoList, title: 'To Do List', desc: t('toDoList'), link: 'https://humoun746.github.io/To-Do-List/', github: 'https://github.com/humoun746/To-Do-List'},
        {img: perfumeLine, title: 'Perfume Line', desc: t('perfumeLine'), link: 'https://humoun746.github.io/perfume-line/', github: 'https://github.com/humoun746/perfume-line'},
        {img: fengShui, title: 'Feng Shui', desc: t('fengShui'), link: 'https://humoun746.github.io/Feng-Shui/', github: 'https://github.com/humoun746/Feng-Shui'},
        {img: porsche, title: 'Porsche', desc: t('porsche'), link: 'https://humoun746.github.io/porsche/', github: 'https://github.com/humoun746/porsche'},
        {img: mountain, title: 'Mountain', desc: t('mountain'), link: 'https://humoun746.github.io/mountain/', github: 'https://github.com/humoun746/mountain'},
        {img: clothing, title: 'Clothing', desc: t('clothing'), link: 'https://humoun746.github.io/clothing/', github: 'https://github.com/humoun746/clothing'}
    ]

    const skills = [
        {img: html, text: t('html')},
        {img: css, text: t('css')},
        {img: sass, text: t('scss')},
        {img: js, text: t('js')},
        {img: react, text: t('react')}
    ]

    const contacts = [
        {img: phone, name: t('phoneNumber'),  text: '+998 94 659 24 40'},
        {img: mail, name: t('email'),  text: 'humoun746@gmail.com'},
        {img: location, name: t('city')}
    ]

    return (
        <main className="main">
            <section className="about container" id='about'>
                <motion.div initial={{opacity: 0, y: 50}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} transition={{duration: 0.6}}>
                    <h2 className="about__title section__title">{t('about')}</h2>

                    <div className="about__card">
                        <div className="about__card_profile">
                            <img src={profile} alt=""/>
                        </div>

                        <div className="about__card_info">
                            <h3 className='about__card_name'>{t('aboutTitle')}</h3>
                            <h3 className="about__card_text">{t('aboutText')}</h3>
                        </div>
                    </div>
                </motion.div>
            </section>

            <section className="skills container" id='skills'>
                <motion.div initial={{opacity: 0, y: 50}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} transition={{duration: 0.6}}>
                    <h2 className="skills__title section__title">{t('mySkills')}</h2>

                    <div className="skills__cards">
                        {skills.map(skill => 
                            <div className="skills__card" key={skill.text}>
                                <img src={skill.img} alt=""/>
                                <h3 className="skills__card_text">{skill.text}</h3>
                            </div>
                        )}
                    </div>
                </motion.div>
            </section>

            <section className="portfolio container" id='portfolio'>
                <motion.div initial={{opacity: 0, y: 50}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} transition={{duration: 0.6}}>
                    <h2 className="portfolio__title section__title">{t('portfolio')}</h2>

                    <div className="portfolio__cards">
                        {projects.map(project =>
                            <div className="portfolio__card" key={project.title}>
                                <img src={project.img} alt=""/>

                                <div className="portfolio__card_info">
                                    <h3 className="portfolio__card_title">{project.title}</h3>
                                    <h3 className="portfolio__card_desc">{project.desc}</h3>

                                    <div className="portfolio__card_btns">
                                        <a href={project.link} className="portfolio__card_btn">{t('visitBtn')}</a>
                                        <a href={project.github} className="portfolio__card_btn">GitHub</a>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            </section>

            <section className="contacts container" id="contacts">
                <motion.div initial={{opacity: 0, y: 50}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} transition={{duration: 0.6}}>
                    <h2 className="contacts__title section__title">{t('contacts')}</h2>

                    <div className="contacts__inner">
                        <form className="contacts__form" action="https://formspree.io/f/xykvgovl" method="POST">
                            <h3 className="contacts__text">{t('formTitle')}</h3>
                            <input type="text" name="name" placeholder={t('formName')} required/>
                            <input type="email" name="email" placeholder={t('formEmail')} required/>
                            <textarea name="message" placeholder={t('formMessage')} required></textarea>
                            <button type="submit">{t('formSubmit')}</button>
                        </form>

                        <div className="contacts__cards">
                            {contacts.map(item =>
                                <div className="contacts__card" key={item.name}>
                                    <img src={item.img} alt="" />
                                    <div className="contacts__card_info">
                                        <h3 className="contacts__card_title">{item.name}</h3>
                                        <h3 className="contacts__card_link">{item.text}</h3>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            </section>
        </main>
    )
}
