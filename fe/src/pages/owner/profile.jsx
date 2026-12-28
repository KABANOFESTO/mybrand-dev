import { useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../../lib/api';
import { useTheme } from '../../contexts/ThemeContext';

const EMPTY_PROFILE = {
    headline: '',
    bio: '',
    about: '',
    location: '',
    website: '',
    github: '',
    linkedin: '',
    resumeUrl: '',
};

const SOCIAL_PROVIDERS = [
    { id: 'google', label: 'Google', envUrl: import.meta.env.VITE_GOOGLE_OAUTH_URL, icon: 'bi-google' },
    { id: 'facebook', label: 'Facebook', envUrl: import.meta.env.VITE_FACEBOOK_OAUTH_URL, icon: 'bi-facebook' },
];

function ProfileField({ label, name, value, onChange, type = 'text', placeholder = '' }) {
    return (
        <label className="settings-field">
            <span>{label}</span>
            <input name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} />
        </label>
    );
}

const OwnerProfilePage = () => {
    const { theme, setTheme } = useTheme();
    const [account, setAccount] = useState(null);
    const [profile, setProfile] = useState(EMPTY_PROFILE);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [pageError, setPageError] = useState('');
    const [profileMessage, setProfileMessage] = useState('');
    const [passwordValues, setPasswordValues] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
    const [passwordMessage, setPasswordMessage] = useState('');
    const [passwordBusy, setPasswordBusy] = useState(false);

    const changePasswordUrl = import.meta.env.VITE_CHANGE_PASSWORD_URL;
    const configuredProviders = useMemo(() => SOCIAL_PROVIDERS.filter((provider) => provider.envUrl), []);

    useEffect(() => {
        let active = true;
        apiRequest('/profiles/me')
            .then((result) => {
                if (!active) return;
                setAccount(result.user);
                setProfile({ ...EMPTY_PROFILE, ...(result.profile || {}) });
            })
            .catch((error) => {
                if (active) setPageError(error.message || 'Could not load your profile. Sign in and try again.');
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => { active = false; };
    }, []);

    const updateProfile = (event) => {
        const { name, value } = event.target;
        setProfile((current) => ({ ...current, [name]: value }));
        setProfileMessage('');
    };

    const saveProfile = async (event) => {
        event.preventDefault();
        setSaving(true);
        setProfileMessage('');
        try {
            const saved = await apiRequest('/profiles/me', {
                method: 'PATCH',
                body: JSON.stringify(profile),
            });
            setAccount(saved.user);
            setProfile({ ...EMPTY_PROFILE, ...(saved.profile || {}) });
            setProfileMessage('Profile saved successfully.');
        } catch (error) {
            setProfileMessage(error.message || 'Could not save your profile.');
        } finally {
            setSaving(false);
        }
    };

    const updatePasswordField = (event) => {
        setPasswordValues((current) => ({ ...current, [event.target.name]: event.target.value }));
        setPasswordMessage('');
    };

    const changePassword = async (event) => {
        event.preventDefault();
        if (!changePasswordUrl) return;
        if (passwordValues.newPassword.length < 8) {
            setPasswordMessage('Use at least 8 characters for your new password.');
            return;
        }
        if (passwordValues.newPassword !== passwordValues.confirmPassword) {
            setPasswordMessage('The new passwords do not match.');
            return;
        }
        setPasswordBusy(true);
        setPasswordMessage('');
        try {
            await apiRequest(changePasswordUrl, {
                method: 'POST',
                body: JSON.stringify({
                    currentPassword: passwordValues.currentPassword,
                    newPassword: passwordValues.newPassword,
                }),
            });
            setPasswordValues({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setPasswordMessage('Password updated successfully.');
        } catch (error) {
            setPasswordMessage(error.message || 'Could not update your password.');
        } finally {
            setPasswordBusy(false);
        }
    };

    if (loading) {
        return <div className="settings-page"><p className="settings-status" role="status">Loading settings…</p></div>;
    }

    return (
        <div className="settings-page">
            <section className="settings-page-heading">
                <div>
                    <p className="owner-section-eyebrow">Account</p>
                    <h1>Settings</h1>
                    <p>Manage your profile, appearance, and account access.</p>
                </div>
                {account && <span className="settings-account-pill"><i className="bi bi-person-check" /> {account.role}</span>}
            </section>

            {pageError && <div className="settings-alert settings-alert-error" role="alert">{pageError}</div>}

            <section className="settings-card" aria-labelledby="appearance-title">
                <div className="settings-card-heading">
                    <div className="settings-heading-icon"><i className="bi bi-circle-half" /></div>
                    <div><h2 id="appearance-title">Appearance</h2><p>Choose a theme for the portfolio, dashboards, and sign-in pages.</p></div>
                </div>
                <div className="settings-theme-options" role="radiogroup" aria-label="Page theme">
                    {[
                        { value: 'light', label: 'White', description: 'A bright, high-contrast workspace', icon: 'bi-sun' },
                        { value: 'dark', label: 'Black', description: 'A focused dark workspace', icon: 'bi-moon-stars' },
                    ].map((option) => (
                        <button
                            type="button"
                            key={option.value}
                            role="radio"
                            aria-checked={theme === option.value}
                            className={`settings-theme-choice ${theme === option.value ? 'is-selected' : ''}`}
                            onClick={() => setTheme(option.value)}
                        >
                            <span className={`settings-theme-preview ${option.value}`}><i className={`bi ${option.icon}`} /></span>
                            <span className="settings-theme-copy"><strong>{option.label}</strong><small>{option.description}</small></span>
                            <i className={`bi ${theme === option.value ? 'bi-check-circle-fill' : 'bi-circle'} settings-theme-check`} aria-hidden="true" />
                        </button>
                    ))}
                </div>
            </section>

            <section className="settings-card" aria-labelledby="account-title">
                <div className="settings-card-heading">
                    <div className="settings-heading-icon"><i className="bi bi-person-vcard" /></div>
                    <div><h2 id="account-title">Account</h2><p>Your sign-in identity and account role.</p></div>
                </div>
                <div className="settings-account-grid">
                    <div><span>Name</span><strong>{account?.name || '—'}</strong></div>
                    <div><span>Email</span><strong>{account?.email || '—'}</strong></div>
                    <div><span>Role</span><strong>{account?.role || '—'}</strong></div>
                </div>
                <p className="settings-help">Name and email updates need an account-management endpoint, which the current API does not provide.</p>
            </section>

            <section className="settings-card" aria-labelledby="profile-title">
                <div className="settings-card-heading">
                    <div className="settings-heading-icon"><i className="bi bi-person-lines-fill" /></div>
                    <div><h2 id="profile-title">Public profile</h2><p>These details are saved to your account and used by portfolio features.</p></div>
                </div>
                <form onSubmit={saveProfile}>
                    <div className="settings-form-grid">
                        <ProfileField label="Professional headline" name="headline" value={profile.headline} onChange={updateProfile} placeholder="Full-stack developer and AI/ML engineer" />
                        <ProfileField label="Location" name="location" value={profile.location} onChange={updateProfile} placeholder="City, country" />
                        <ProfileField label="Website" name="website" value={profile.website} onChange={updateProfile} type="url" placeholder="https://example.com" />
                        <ProfileField label="GitHub" name="github" value={profile.github} onChange={updateProfile} type="url" placeholder="https://github.com/username" />
                        <ProfileField label="LinkedIn" name="linkedin" value={profile.linkedin} onChange={updateProfile} type="url" placeholder="https://linkedin.com/in/username" />
                        <ProfileField label="Resume URL" name="resumeUrl" value={profile.resumeUrl} onChange={updateProfile} type="url" placeholder="https://example.com/resume.pdf" />
                        <label className="settings-field settings-field-wide">
                            <span>Short bio</span>
                            <textarea name="bio" rows="3" maxLength="1000" value={profile.bio} onChange={updateProfile} placeholder="A short introduction for your profile." />
                            <small>{profile.bio.length}/1000</small>
                        </label>
                        <label className="settings-field settings-field-wide">
                            <span>About</span>
                            <textarea name="about" rows="5" maxLength="5000" value={profile.about} onChange={updateProfile} placeholder="More about your work and experience." />
                            <small>{profile.about.length}/5000</small>
                        </label>
                    </div>
                    <div className="settings-form-actions">
                        {profileMessage && <p className="settings-inline-message" role="status">{profileMessage}</p>}
                        <button type="submit" className="settings-primary-button" disabled={saving || Boolean(pageError)}>
                            {saving ? 'Saving…' : 'Save profile'}
                        </button>
                    </div>
                </form>
            </section>

            <section className="settings-card" aria-labelledby="security-title">
                <div className="settings-card-heading">
                    <div className="settings-heading-icon"><i className="bi bi-shield-lock" /></div>
                    <div><h2 id="security-title">Security</h2><p>Update the password used to access your account.</p></div>
                </div>
                {!changePasswordUrl && <div className="settings-alert settings-alert-note">Password changes are not available yet because the current API has no change-password endpoint.</div>}
                <form className="settings-form-grid" onSubmit={changePassword}>
                    <ProfileField label="Current password" name="currentPassword" value={passwordValues.currentPassword} onChange={updatePasswordField} type="password" />
                    <ProfileField label="New password" name="newPassword" value={passwordValues.newPassword} onChange={updatePasswordField} type="password" />
                    <ProfileField label="Confirm new password" name="confirmPassword" value={passwordValues.confirmPassword} onChange={updatePasswordField} type="password" />
                    <div className="settings-form-actions settings-field-wide">
                        {passwordMessage && <p className="settings-inline-message" role="status">{passwordMessage}</p>}
                        <button type="submit" className="settings-primary-button" disabled={!changePasswordUrl || passwordBusy}>
                            {passwordBusy ? 'Updating…' : 'Update password'}
                        </button>
                    </div>
                </form>
            </section>

            <section className="settings-card" aria-labelledby="connections-title">
                <div className="settings-card-heading">
                    <div className="settings-heading-icon"><i className="bi bi-link-45deg" /></div>
                    <div><h2 id="connections-title">Connected accounts</h2><p>Use a third-party account to sign in.</p></div>
                </div>
                <div className="settings-provider-list">
                    {SOCIAL_PROVIDERS.map((provider) => (
                        <div className="settings-provider-row" key={provider.id}>
                            <span className={`settings-provider-icon ${provider.id}`}><i className={`bi ${provider.icon}`} /></span>
                            <div className="settings-provider-copy"><strong>{provider.label}</strong><small>{provider.envUrl ? 'Sign-in URL configured' : 'Not configured'}</small></div>
                            {provider.envUrl ? (
                                <a className="settings-secondary-button" href={provider.envUrl}>Continue with {provider.label}</a>
                            ) : (
                                <button className="settings-secondary-button" type="button" disabled>Unavailable</button>
                            )}
                        </div>
                    ))}
                </div>
                {!configuredProviders.length && <p className="settings-help">Google and Facebook OAuth routes are not implemented by the current backend. These controls will activate once the provider flows are configured.</p>}
            </section>
        </div>
    );
};

export default OwnerProfilePage;
