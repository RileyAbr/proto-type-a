import { NextPageExtended } from '@/old/pages/_app'

const ContactSocialLink = ({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) => {
  return (
    <div className="contact-social-media-icon-wrapper">
      <a
        href={href}
        className="contact-social-media-icon-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    </div>
  )
}

const Contact: NextPageExtended = () => {
  return (
    <div className="contact-page-container">
      <h1 className="visually-hidden-accessible">
        Contact Me and Social Media
      </h1>
      <section className="contact-form-section">
        <h2>Contact me directly</h2>

        <form
          className="contact-form"
          method="post"
          name="contact"
          id="contact-form"
          onSubmit={e => {
            e.preventDefault()
            alert('Sent!')
          }}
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
      <section>
        <h2>Or find me on Socials</h2>

        <div className="contact-social-media-icons-row">
          <ContactSocialLink href="https://bsky.app/profile/rileyabrahamson.com">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="200"
              height="200"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="0"
              viewBox="0 0 576 512"
              className="contact-social-media-icon"
              style={{ padding: 10 }}
            >
              <title>Bluesky</title>
              <path
                stroke="none"
                d="M407.8 294.7c-3.3-.4-6.7-.8-10-1.3 3.4.4 6.7.9 10 1.3M288 227.1c-26.1-50.7-97.1-145.2-163.1-191.8C61.6-9.4 37.5-1.7 21.6 5.5 3.3 13.8 0 41.9 0 58.4S9.1 194 15 213.9c19.5 65.7 89.1 87.9 153.2 80.7 3.3-.5 6.6-.9 10-1.4-3.3.5-6.6 1-10 1.4-93.9 14-177.3 48.2-67.9 169.9C220.6 589.1 265.1 437.8 288 361.1c22.9 76.7 49.2 222.5 185.6 103.4 102.4-103.4 28.1-156-65.8-169.9-3.3-.4-6.7-.8-10-1.3 3.4.4 6.7.9 10 1.3 64.1 7.1 133.6-15.1 153.2-80.7C566.9 194 576 75 576 58.4s-3.3-44.7-21.6-52.9c-15.8-7.1-40-14.9-103.2 29.8C385.1 81.9 314.1 176.4 288 227.1"
              ></path>
            </svg>
          </ContactSocialLink>

          <ContactSocialLink href="https://github.com/RileyAbr">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="200"
              height="200"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="0"
              viewBox="0 0 512 512"
              className="contact-social-media-icon"
            >
              <title>GitHub</title>
              <path
                stroke="none"
                d="M256 32C132.3 32 32 134.9 32 261.7c0 101.5 64.2 187.5 153.2 217.9 1.4.3 2.6.4 3.8.4 8.3 0 11.5-6.1 11.5-11.4 0-5.5-.2-19.9-.3-39.1-8.4 1.9-15.9 2.7-22.6 2.7-43.1 0-52.9-33.5-52.9-33.5-10.2-26.5-24.9-33.6-24.9-33.6-19.5-13.7-.1-14.1 1.4-14.1h.1c22.5 2 34.3 23.8 34.3 23.8 11.2 19.6 26.2 25.1 39.6 25.1 10.5 0 20-3.4 25.6-6 2-14.8 7.8-24.9 14.2-30.7-49.7-5.8-102-25.5-102-113.5 0-25.1 8.7-45.6 23-61.6-2.3-5.8-10-29.2 2.2-60.8 0 0 1.6-.5 5-.5 8.1 0 26.4 3.1 56.6 24.1 17.9-5.1 37-7.6 56.1-7.7 19 .1 38.2 2.6 56.1 7.7 30.2-21 48.5-24.1 56.6-24.1 3.4 0 5 .5 5 .5 12.2 31.6 4.5 55 2.2 60.8 14.3 16.1 23 36.6 23 61.6 0 88.2-52.4 107.6-102.3 113.3 8 7.1 15.2 21.1 15.2 42.5 0 30.7-.3 55.5-.3 63 0 5.4 3.1 11.5 11.4 11.5 1.2 0 2.6-.1 4-.4C415.9 449.2 480 363.1 480 261.7 480 134.9 379.7 32 256 32"
              ></path>
            </svg>
          </ContactSocialLink>

          <ContactSocialLink href="https://www.linkedin.com/in/rlyabr/">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="200"
              height="200"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="0"
              viewBox="0 0 448 512"
              className="contact-social-media-icon"
            >
              <title>LinkedIn</title>
              <path
                stroke="none"
                d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3M135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5m282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9z"
              ></path>
            </svg>
          </ContactSocialLink>
        </div>
      </section>
    </div>
  )
}

Contact.thinLayout = true
Contact.backButtonLink = '/'

export default Contact
