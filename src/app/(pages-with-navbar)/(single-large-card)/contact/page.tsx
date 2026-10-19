import { ContactSocialLink } from '@/components/ContactSocialLink/ContactSocialLink'
import { DiscordIcon } from '@/components/icons/DiscordIcon'
import { Heading2 } from '@/components/Typography/Typography'
import { sharedSocialLinks, SocialLink } from '@/lib/social-links'

const contactSocialLinks: SocialLink[] = [...sharedSocialLinks]

export default async function Contact() {
  return (
    <>
      <h1 className="visually-hidden-accessible">Contact Me</h1>

      <div className="contact-container">
        <section>
          <Heading2>Reach out on socials</Heading2>

          <div>
            <ContactSocialLink
              label={'d.boy9'}
              href="https://discord.gg/XUNbETHs"
              icon={DiscordIcon}
            />
            {/* {contactSocialLinks.map(link => <ContactSocialLink label={link.}/>)} */}
          </div>
        </section>

        <section className="contact-">
          <Heading2>Or contact me directly</Heading2>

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
