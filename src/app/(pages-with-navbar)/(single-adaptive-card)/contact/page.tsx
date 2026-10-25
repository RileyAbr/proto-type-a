import { ContactSocialLink } from '@/components/ContactSocialLink/ContactSocialLink'
import { BlueskyIcon } from '@/components/icons/BlueskyIcon'
import { DiscordIcon } from '@/components/icons/DiscordIcon'
import { GitHubIcon } from '@/components/icons/GitHubIcon'
import { Heading2 } from '@/components/Typography/Typography'
import styles from './contact.module.css'

// const contactSocialLinks: SocialLink[] = [...sharedSocialLinks]

const contactSocialLinks = [
  {
    name: 'Bluesky',
    username: '@rileyabrahamson.com',
    href: 'https://bsky.app/profile/rileyabrahamson.com',
    icon: BlueskyIcon,
  },
  {
    name: 'Discord',
    username: 'd.boy9',
    href: 'https://discord.gg/XUNbETHs',
    icon: DiscordIcon,
  },
  {
    name: 'GitHub',
    username: 'RileyAbr',
    href: 'https://github.com/RileyAbr',
    icon: GitHubIcon,
  },
  {
    name: 'LinkedIn',
    username: 'rlyabr',
    href: 'https://www.linkedin.com/in/rlyabr',
    icon: GitHubIcon,
  },
]

export default async function Contact() {
  return (
    <>
      <h1 className="visually-hidden-accessible">Contact Me</h1>

      <div className={styles['contact-container']}>
        <section>
          <Heading2 className={styles['contact-heading']}>
            Reach out on socials
          </Heading2>

          <div className={styles['contact-social-links']}>
            {contactSocialLinks.map(socialLink => (
              <ContactSocialLink
                key={socialLink.name}
                label={socialLink.username}
                href={socialLink.href}
                icon={socialLink.icon}
              />
            ))}
          </div>
        </section>

        <section className="contact-">
          <Heading2 className={styles['contact-heading']}>
            Or contact me directly
          </Heading2>

          <form
            className="contact-form"
            method="post"
            name="contact"
            id="contact-form"
          >
            <fieldset className="contact-form-fieldset">
              <div className="contact-form-row">
                <label className="contact-form-label">
                  Name
                  <input
                    id="input-name"
                    className="contact-form-input"
                    name="name"
                    type="text"
                    placeholder="Your Name"
                  />
                </label>

                <label className="contact-form-label">
                  Email
                  <input
                    id="input-email"
                    className="contact-form-input"
                    name="email"
                    type="email"
                    placeholder="name@website.com"
                  />
                </label>
              </div>

              <div className="contact-form-row">
                <label className="contact-form-label">
                  Reason for Contact
                  <select
                    id="input-reason"
                    className="contact-form-input"
                    name="reason"
                  >
                    <option value="employment">Employment Inquiry</option>
                    <option value="collab">Project Collaboration</option>
                    <option value="freelance">Freelance Work</option>
                    <option value="bug">Bug Report</option>
                    <option value="chat">Just Chattin&apos;</option>
                  </select>
                </label>

                <label className="contact-form-label">
                  Favorite Ice Cream Flavor
                  <input
                    id="input-ice-cream"
                    className="contact-form-input"
                    name="favoriteIcecream"
                    type="text"
                    placeholder="Cookies & Cream"
                  />
                </label>
              </div>

              <label className="contact-form-label contact-form-row-fill">
                Message
                <textarea
                  id="input-message"
                  className="contact-form-textarea"
                  name="message"
                  placeholder="What's up?"
                ></textarea>
              </label>
            </fieldset>

            <button className="contact-form-submit-button" type="submit">
              Submit
            </button>
          </form>
        </section>
      </div>
    </>
  )
}
