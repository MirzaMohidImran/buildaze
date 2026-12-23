'use client';
// A <form> that never submits (the journal search box: onsubmit="return false" in the original).
export default function NoSubmitForm({ children, ...props }) {
  return (
    <form {...props} onSubmit={(e) => e.preventDefault()}>
      {children}
    </form>
  );
}
