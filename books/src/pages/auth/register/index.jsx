export default function Register() {
  return (
    <div
      className="modal modal-sheet position-static d-block p-4 py-md-5"
      tabIndex="-1"
      role="dialog"
      id="modalRegister"
    >
      <div className="modal-dialog">
        <div className="modal-content rounded-4 shadow">
          <div className="modal-header p-5 pb-4 border-bottom-0 d-flex justify-content-center">
            <h1 className="fw-bold mb-0 fs-2">Create a new account</h1>
          </div>

          <div className="modal-body p-5 pt-0">
            <form>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control rounded-3"
                  id="registerName"
                  placeholder="Your Name"
                />
                <label htmlFor="registerName">Full Name</label>
              </div>

              <div className="form-floating mb-3">
                <input
                  type="email"
                  className="form-control rounded-3"
                  id="registerEmail"
                  placeholder="name@example.com"
                />
                <label htmlFor="registerEmail">Email address</label>
              </div>

              <div className="form-floating mb-3">
                <input
                  type="password"
                  className="form-control rounded-3"
                  id="registerPassword"
                  placeholder="Password"
                />
                <label htmlFor="registerPassword">Password</label>
              </div>

              <button
                className="w-100 mb-2 btn btn-lg rounded-3 btn-success"
                type="submit"
              >
                Register
              </button>

              <small className="text-body-secondary">
                Already have an account? <a href="/login">Login here</a>
              </small>

              <hr className="my-4" />

              <h2 className="fs-5 fw-bold mb-3">Or sign up with</h2>

              <button
                className="w-100 py-2 mb-2 btn btn-outline-secondary rounded-3"
                type="button"
              >
                <i className="fab fa-google me-2"></i>
                Google
              </button>

              <button
                className="w-100 py-2 mb-2 btn btn-outline-primary rounded-3"
                type="button"
              >
                <i className="fab fa-facebook me-2"></i>
                Facebook
              </button>

              <button
                className="w-100 py-2 mb-2 btn btn-outline-dark rounded-3"
                type="button"
              >
                <i className="fab fa-github me-2"></i>
                GitHub
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
