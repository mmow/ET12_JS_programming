import { useState } from 'react';

const CreateAccount = () => {
    const [message, setMessage] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        setMessage('Account registration is not configured yet. Your details have not been saved.');
    };

    return (
        <main className="content-page" id="top">
            <section className="account-page">
                <p className="eyebrow">WELCOME TO MIRA</p>
                <h1>Create your account</h1>
                <p className="account-intro">Sign up to keep your beauty essentials and rituals close.</p>
                <form className="account-form" aria-label="Create account" onSubmit={handleSubmit}>
                    <label htmlFor="account-name">
                        Full name
                        <input id="account-name" name="name" autoComplete="name" required />
                    </label>
                    <label htmlFor="account-email">
                        Email
                        <input id="account-email" name="email" type="email" autoComplete="email" required />
                    </label>
                    <label htmlFor="account-password">
                        Password
                        <input
                            id="account-password"
                            name="password"
                            type="password"
                            autoComplete="new-password"
                            minLength="8"
                            required
                        />
                    </label>
                    <button className="primary-button" type="submit">
                        Create account <span aria-hidden="true">→</span>
                    </button>
                    {message && <p className="account-message" role="status">{message}</p>}
                </form>
            </section>
        </main>
    );
};

export default CreateAccount;
