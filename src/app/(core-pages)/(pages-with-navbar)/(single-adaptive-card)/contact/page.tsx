import { AngleButton } from '@/components/AngleButton/AngleButton'
import { ContactSocialLink } from '@/components/ContactSocialLink/ContactSocialLink'
import { Heading2 } from '@/components/Typography/Typography'
import { Input } from '@/components/ui/Input/Input'
import { Label } from '@/components/ui/Label/Label'
import { Select, SelectOption } from '@/components/ui/Select/Select'
import { TextArea } from '@/components/ui/TextArea/TextArea'
import { contactSocialLinks } from '@/lib/social-links'
import { Metadata } from 'next'
import styles from './contact.module.css'

export const metadata: Metadata = {
  title: 'Contact Me',
}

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
                label={socialLink.username || ''}
                href={socialLink.href}
                icon={socialLink.icon}
                brandColor={socialLink.color}
              />
            ))}
          </div>
        </section>

        <section className={styles['contact-form-section']}>
          <Heading2 className={styles['contact-heading']}>
            Or contact me directly
          </Heading2>

          <form
            className={styles['contact-form']}
            method="post"
            name="contact"
            id="contact-form"
          >
            <fieldset className={styles['contact-form-fieldset']}>
              <div className={styles['contact-form-row']}>
                <Label
                  htmlFor="input-name"
                  className={styles['contact-form-label']}
                >
                  Name
                  <Input
                    id="input-name"
                    className="contact-form-input"
                    name="name"
                    type="text"
                    inputMode="text"
                    autoComplete="name"
                    placeholder="Your Name"
                    required
                  />
                </Label>

                <Label
                  htmlFor="input-email"
                  className={styles['contact-form-label']}
                >
                  Email
                  <Input
                    id="input-email"
                    className="contact-form-input"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="name@website.com"
                    required
                  />
                </Label>
              </div>

              <div className={styles['contact-form-row']}>
                <Label
                  htmlFor="input-reason"
                  className={styles['contact-form-label']}
                >
                  Reason for Contact
                  <Select
                    name="reason"
                    aria-label="Contact Reason"
                    placeholder="Select One"
                    required
                  >
                    <SelectOption value="collab">
                      Project Collaboration
                    </SelectOption>
                    <SelectOption value="freelance">
                      Freelance Work
                    </SelectOption>
                    <SelectOption value="bug">Bug Report</SelectOption>
                    <SelectOption value="chat">Just Chattin&apos;</SelectOption>
                  </Select>
                </Label>

                <Label
                  htmlFor="input-ice-cream"
                  className={styles['contact-form-label']}
                >
                  Favorite Ice Cream Flavor
                  <Input
                    id="input-ice-cream"
                    className="contact-form-input"
                    name="favoriteIceCream"
                    type="text"
                    inputMode="text"
                    autoComplete="on"
                    placeholder="Cookies & Cream"
                    required
                  />
                </Label>
              </div>

              <div className={styles['contact-form-row']}>
                <Label
                  htmlFor="input-message-body"
                  className={styles['contact-form-label']}
                >
                  Message
                  <TextArea
                    id="input-message-body"
                    className={styles['contact-form-textarea']}
                    name="message"
                    inputMode="text"
                    autoComplete="on"
                    placeholder="What's up?"
                    required
                  />
                </Label>
              </div>

              {/* 🍯 */}
              <label
                htmlFor="input-address"
                className={'visually-hidden-accessible'}
                aria-hidden="true"
              >
                Address
                <input
                  id="input-address"
                  className="visually-hidden-accessible"
                  name="honeyAddress"
                  type="text"
                  inputMode="text"
                  autoComplete="address"
                  tabIndex={-1}
                />
              </label>
            </fieldset>

            <div className={styles['contact-form-submit-container']}>
              <AngleButton>Submit</AngleButton>
            </div>
          </form>
        </section>
      </div>
    </>
  )
}
