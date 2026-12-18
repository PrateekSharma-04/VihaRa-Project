// An error with a status and a code that is safe to send to the client
export const httpError = (status, code, message) =>
  Object.assign(new Error(message), { status, code, expose: true });
