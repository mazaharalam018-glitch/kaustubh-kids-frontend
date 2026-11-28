export default function FormField({ label, name, type = 'text', placeholder, required = false, options, textarea = false, value, onChange }) {
  return <label className="form-field">
    <span>{label}{required && <b> *</b>}</span>
    {options ? <select name={name} required={required} defaultValue=""><option value="" disabled>Select {label.toLowerCase()}</option>{options.map(option => <option key={option} value={option}>{option}</option>)}</select>
      : textarea ? <textarea name={name} rows="4" placeholder={placeholder} required={required} />
      : <input name={name} type={type} placeholder={placeholder} required={required} value={value} onChange={onChange} />}
  </label>
}
