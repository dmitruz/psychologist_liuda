import React, { useEffect, useState } from 'react';
import './ContactForm.scss';

type FormData = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    message: string;
};

const initialData: FormData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
};

export const ContactForm = ({ handleCloseMenu }: { handleCloseMenu: () => void }) => {
    const [data, setData] = useState<FormData>(initialData);
    const [sent, setSent] = useState(false);

    // Close on Escape
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') handleCloseMenu();
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [handleCloseMenu]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // TODO: send `data` to the backend (FastAPI/Django endpoint) once it exists
        console.log('Contact form:', data);
        setSent(true);
        setData(initialData);
    };

    return (
        <div className="contact-form">
            <button
                type="button"
                className="contact-form__close"
                onClick={handleCloseMenu}
                aria-label="Закрити форму"
            >
                &times;
            </button>

            <h2 className="contact-form__title">Зв'язатися зі мною</h2>
            <p className="contact-form__subtitle">
                Залиште свої контакти — я відповім найближчим часом.
            </p>

            {sent ? (
                <div className="contact-form__success">
                    Дякую! Ваше повідомлення надіслано.
                    <button
                        type="button"
                        className="contact-form__button"
                        onClick={handleCloseMenu}
                    >
                        Закрити
                    </button>
                </div>
            ) : (
                <form className="contact-form__form" onSubmit={handleSubmit}>
                    <div className="contact-form__row">
                        <input
                            name="firstName"
                            type="text"
                            placeholder="Ім'я"
                            className="contact-form__input"
                            value={data.firstName}
                            onChange={handleChange}
                            required
                            autoFocus
                        />
                        <input
                            name="lastName"
                            type="text"
                            placeholder="Прізвище"
                            className="contact-form__input"
                            value={data.lastName}
                            onChange={handleChange}
                        />
                    </div>
                    <input
                        name="email"
                        type="email"
                        placeholder="Електронна пошта"
                        className="contact-form__input"
                        value={data.email}
                        onChange={handleChange}
                        required
                    />
                    <input
                        name="phone"
                        type="tel"
                        placeholder="Номер телефону"
                        className="contact-form__input"
                        value={data.phone}
                        onChange={handleChange}
                    />
                    <textarea
                        name="message"
                        placeholder="Що саме вас цікавить?"
                        className="contact-form__input contact-form__textarea"
                        rows={4}
                        value={data.message}
                        onChange={handleChange}
                    />
                    <button type="submit" className="contact-form__button">
                        Відправити
                    </button>
                </form>
            )}
        </div>
    );
};
