import "./Contact_Form.css";

export default function Contact_Form() {
  return (
    <>
      <div className="contact-form-container">
        <div className="form-wrapper">
          <div className="form-header">
            <h2 className="text-center">CONTACT SECTION </h2>
          </div>

          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="userName" className="form-label">
                User Name
              </label>
              <input
                type="text"
                id="userName"
                className="form-control custom-input"
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="userAge" className="form-label">
                User Age
              </label>
              <input
                type="number"
                id="userAge"
                className="form-control custom-input"
                placeholder="Enter your age"
              />
            </div>

            <div className="form-group">
              <label htmlFor="userEmail" className="form-label">
                User Email
              </label>
              <input
                type="email"
                id="userEmail"
                className="form-control custom-input"
                placeholder="Enter your email address"
              />
            </div>

            <div className="form-group">
              <label htmlFor="userPassword" className="form-label">
                User Password
              </label>
              <input
                type="password"
                id="userPassword"
                className="form-control custom-input"
                placeholder="Enter your password"
              />
            </div>

            <button type="submit" className="btn-submit">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
