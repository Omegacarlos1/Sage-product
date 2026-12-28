const assert = require("node:assert/strict");
const request = require("supertest");

async function signupAndVerify(app, {
  email,
  password,
  instructor = false,
  displayName,
}) {
  const endpoint = instructor
    ? "/api/v1/auth/instructor/signup"
    : "/api/v1/auth/signup";

  const body = instructor
    ? { email, password, displayName }
    : { email, password };

  const signup = await request(app)
    .post(endpoint)
    .send(body)
    .expect(201);

  const verificationToken = signup.body.verificationToken;

  assert.equal(
    typeof verificationToken,
    "string",
    "Signup should return a verification token in test mode",
  );

  await request(app)
    .post("/api/v1/auth/verify-email")
    .send({ token: verificationToken })
    .expect(200);

  return signup.body.user;
}

async function signupVerifyAndLogin(app, options) {
  const user = await signupAndVerify(app, options);

  const login = await request(app)
    .post("/api/v1/auth/login")
    .send({
      email: options.email,
      password: options.password,
    })
    .expect(200);

  return {
    user,
    accessToken: login.body.tokens.accessToken,
    refreshToken: login.body.tokens.refreshToken,
  };
}

module.exports = {
  signupAndVerify,
  signupVerifyAndLogin,
};