import React, { useState } from 'react';
import './Header.scss';
import '../MobileMenu/MobileMenu.scss';
// TODO: replace with the real logo file (svg/png) in ../images
import logo from '../images/phone-call.svg';
import burgerMenu from '../images/burger-simple.svg';
import burgerSimple from '../images/burger-menu-right-svgrepo-com.svg';
import { MobileMenu } from '../MobileMenu/MobileMenu';

export const Header = () => {
    const [currentImage, setCurrentImage] = useState(burgerMenu);
    const [menuOpened, setMenuOpened] = useState(false);

    const handleImageClick = () => {
        setCurrentImage(currentImage === burgerSimple ? burgerMenu : burgerSimple);
        setMenuOpened(!menuOpened);
    };

    const handleCloseMenu = () => {
        setMenuOpened(false);
        setCurrentImage(burgerMenu);
    };

    return (
        <header className="header" id="home">

            <nav className="header__navigation">

                <a href="#home" className="logo">
                    <img src={logo} alt="Басс Людмила — психологиня" className="logo__img" />
                </a>


                <a href="#menu" className="burger" onClick={handleImageClick}>
                    <img src={currentImage} alt="burgerMenu" className="burger__img" />

                </a>

                <div className="menu-content">
                    <ul className="mobile__list">
                        <li className="mobile__list-item">
                            <a href="#about-me" className="mobile__text">Про Менe
                            </a>
                        </li>
                        <li className="mobile__list-item">
                            <a href="#my-services" className="mobile__text">Послуги та ціни
                            </a>
                        </li>

                        <li className="mobile__list-item">
                            <a href="#reviews" className="mobile__text">Відгуки
                            </a>
                        </li>
                        <li className="mobile__list-item">
                            <a href="#contacts" className="mobile__text">Контакти
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>
            <div className="header__content">
                <h1 className="header__title">Психологиня</h1>
                <span className="header__subtitle">
                    Басс Людмила
                </span>
            </div>

            {menuOpened && (
                <MobileMenu handleCloseMenu={handleCloseMenu} />
            )}
        </header>
    )
}