// Error name and message with connection strings and Atlas hosts removed
export const describeError = (error) => {
  const message = String(error?.message ?? error)
    .replace(/mongodb(\+srv)?:\/\/\S+/gi, "<uri>")
    .replace(/[\w.-]+\.mongodb\.net(:\d+)?/gi, "<host>");

  return `${error?.name ?? "Error"}: ${message}`;
};
