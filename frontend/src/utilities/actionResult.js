// In production, Next.js hides the message of an error thrown inside a server
// action, so the user would see a generic "Server Components render" text
// instead of e.g. "Wrong password".
// So a server action catches its error and returns toActionError(error),
// and the client calls it through unwrapAction(), which throws it again as a
// normal Error that useMutation's onError (and toast) can show.

export function toActionError(error) {
  const message = error instanceof Error ? error.message : String(error ?? "");

  return {
    actionError: true,
    message: message || "Something went wrong. Please try again.",
  };
}

export function unwrapAction(action) {
  return async (...args) => {
    const result = await action(...args);

    if (result?.actionError) {
      throw new Error(result.message);
    }

    return result;
  };
}
