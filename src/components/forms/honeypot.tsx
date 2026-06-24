export function HoneypotField() {
  return (
    <div
      className="absolute opacity-0 pointer-events-none h-0 w-0 overflow-hidden"
      aria-hidden="true"
      tabIndex={-1}
    >
      <label htmlFor="website">Website</label>
      <input
        type="text"
        id="website"
        name="website"
        autoComplete="off"
        tabIndex={-1}
      />
    </div>
  );
}
